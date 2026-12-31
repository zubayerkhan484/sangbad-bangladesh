// Google Doc-এর Markdown লেখা থেকে খবর আলাদা করে।
function parseDoc(text,key){
 'use strict';
 var ESC=/\\([\\`*_{}\[\]()#+\-.!|<>~=$&^:"'])/g,LINK=/\[((?:[^\[\]\\]|\\.)*)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g;
 var h=function(s){return s.replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
 var clean=function(s){return s.replace(/\*\*/g,'').replace(ESC,'$1').replace(/\s*\{#[^}]*\}\s*$/,'').trim()};
 var fmt=function(s){
  s=s.replace(ESC,function(_,c){return '\u0001'+c.charCodeAt(0)+'\u0002'});
  s=h(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g,'$1<i>$2</i>').replace(/\*\*/g,'');
  return s.replace(/\u0001(\d+)\u0002/g,function(_,n){return '&#'+n+';'});
 };
 var inline=function(s){
  var o='',p=0,m;LINK.lastIndex=0;
  while((m=LINK.exec(s))){o+=fmt(s.slice(p,m.index))+'<a href="'+h(m[2].replace(/\\/g,''))+'" target="_blank" rel="noopener noreferrer">'+fmt(m[1])+'</a>';p=m.index+m[0].length}
  return o+fmt(s.slice(p));
 };
 var hash=function(s){for(var a=0xdeadbeef,b=0x41c6ce57,i=0;i<s.length;i++){var c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);return ('0000000'+(a>>>0).toString(16)).slice(-8)};
 var IM={};
 text=text.replace(/^\s*\[(image\d+)\]:\s*<?(data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+\/=]+)>?\s*$/gm,function(_,k,u){IM[k]=u;return ''});
 var IMG=/!\[[^\]]*\](?:\[(image\d+)\]|\((https:\/\/[^\s()"<>]+)\))/g;
 var LI=/^\s*([-*+]|\d+[.)])\s+(.*)$/;
 function body(L){
  var o=[],i=0,m;
  while(i<L.length){
   var l=L[i].trim();
   if(/!\[[^\]]*\][\[(]/.test(l)){
    IMG.lastIndex=0;while((m=IMG.exec(l))){var u=m[1]?IM[m[1]]:m[2];if(u)o.push('<figure><img src="'+h(u)+'" alt=""></figure>')}
    l=l.replace(IMG,'').replace(/\*\*/g,'').trim();if(l)o.push('<p>'+inline(l)+'</p>');i++;continue;
   }
   if(!l||/^\[image\d+\]:/.test(l)||/^(\*\s*\*\s*\*|---+)$/.test(l)){i++;continue}
   if((m=l.match(/^#{3,6}\s+(.*)$/))){if(clean(m[1]))o.push('<h3>'+h(clean(m[1]))+'</h3>');i++;continue}
   if(l[0]==='|'){
    var R=[];
    for(;i<L.length&&L[i].trim()[0]==='|';i++){
     var c=L[i].trim().replace(/^\|/,'').replace(/\|$/,'').replace(/\\\|/g,'\u0003').split('|').map(function(x){return x.replace(/\u0003/g,'\\|').replace(/\\\*\\\*/g,'**').trim()});
     if(c.some(Boolean)&&!c.every(function(x){return /^:?-+:?$/.test(x)}))R.push(c);
    }
    if(R.length)o.push('<div class="tw"><table><thead><tr>'+R[0].map(function(x){return '<th>'+inline(x.replace(/\*\*/g,''))+'</th>'}).join('')+'</tr></thead><tbody>'+R.slice(1).map(function(r){return '<tr>'+r.map(function(x){return '<td>'+inline(x)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>');
    continue;
   }
   if((m=L[i].match(LI))){
    var num=/\d/.test(m[1]),t=num?'ol':'ul',it=[];
    while(i<L.length){
     if((m=L[i].match(LI))&&/\d/.test(m[1])===num){it.push(m[2].trim());i++}
     else if(!L[i].trim()&&i+1<L.length&&(m=L[i+1].match(LI))&&/\d/.test(m[1])===num)i++;
     else break;
    }
    o.push('<'+t+'>'+it.map(function(x){return '<li>'+inline(x)+'</li>'}).join('')+'</'+t+'>');continue;
   }
   o.push('<p>'+inline(l)+'</p>');i++;
  }
  return o;
 }
 var secs=[],sec=null,art=null,used={};
 text.normalize('NFC').replace(/^\uFEFF/,'').split(/\r?\n/).forEach(function(l){
  l=l.replace(/^(\s*>)+ ?/,'');
  var m;
  if((m=l.match(/^#\s+(.*)$/))){var n=clean(m[1]);art=null;if(!n)return;sec=secs.filter(function(s){return s.name===n})[0];if(!sec)secs.push(sec={name:n,arts:[]})}
  else if((m=l.match(/^##\s+(.*)$/))){var t=clean(m[1]);art=null;if(!t)return;if(!sec)secs.push(sec={name:'সংবাদ',arts:[]});sec.arts.push(art={t:t,L:[]})}
  else if(art)art.L.push(l);
 });
 var norm=function(s){return s.replace(/\s*\([^)]*\)$/,'').replace(/^[০-৯]+\.\s*/,'').trim()};
 return secs.map(function(s){
  var S={name:s.name,src:'',items:[]},links={},m;
  s.arts.forEach(function(a){
   if(a.t!=='সূত্র')return;
   var raw=a.L.filter(function(l){return !/^বিভাগ\s*[:ঃ]/.test(clean(l))});S.src+=body(raw).join('');
   raw=raw.join('\n');LINK.lastIndex=0;while((m=LINK.exec(raw))){var k=norm(clean(m[1]));(links[k]=links[k]||[]).push(m[2].replace(/\\/g,''))}
  });
  s.arts.forEach(function(a){
   if(a.t==='সূত্র')return;
   var M={},K=[],st=false;
   a.L.forEach(function(l){var m=!st&&clean(l).match(/^(তারিখ|বিভাগ|ভাগ|ধরন|ছবি)\s*[:ঃ：]\s*(.+)$/);if(m&&!M[m[1]])M[m[1]]=m[2];else{if(l.trim())st=true;K.push(l)}});
   var B=body(K),pic='',F=-1;B.some(function(x,i){if(/^<figure>/.test(x)){F=i;return true}});if(F>=0)pic=B.splice(F,1)[0].match(/src="([^"]+)"/)[1];
   var id=hash(key+'|'+s.name+'|'+a.t),n=2;while(used[id])id=hash(key+'|'+s.name+'|'+a.t+'|'+n++);used[id]=1;
   var d=(M['তারিখ']||'').split('·'),lead=B.filter(function(x){return x.slice(0,3)==='<p>'})[0]||'';
   S.items.push({id:id,t:a.t,d:d[0].trim(),p:d.slice(1).join('·').trim(),c:M['বিভাগ']||'অন্যান্য',f:/কাল্পনিক/.test(M['ধরন']||''),g:pic,cap:M['ছবি']||'',l:lead.replace(/<[^>]+>/g,''),b:B.join(''),s:(links[norm(a.t)]||[]).filter(function(u,i,A){return A.indexOf(u)===i})});
  });
  return S;
 });
}
if(typeof module!=='undefined')module.exports=parseDoc;
