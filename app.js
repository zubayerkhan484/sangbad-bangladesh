(function(){
'use strict';
var main=document.getElementById('main'),nav=document.getElementById('periods'),S=[],A=[],byId={},st={q:'',c:'',n:40};
var bn=function(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})};
var e=function(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var short=function(s){return s.replace(/^বাংলাদেশ /,'')};
var norm=function(s){return s.normalize('NFC').toLowerCase().replace(/[0-9]/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})};
var root=document.documentElement,btn=document.getElementById('theme');
function theme(t){root.dataset.theme=t;btn.textContent=t==='dark'?'হালকা রং':'গাঢ় রং'}
var saved;try{saved=localStorage.getItem('theme')}catch(x){}
theme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
btn.onclick=function(){var t=root.dataset.theme==='dark'?'light':'dark';theme(t);try{localStorage.setItem('theme',t)}catch(x){}};
function drawNav(cur){
 var g='';
 nav.innerHTML='<a href="#/"'+(cur===-1?' aria-current="page"':'')+'>সব খবর <span>'+bn(A.length)+'</span></a>'+
 S.map(function(s,i){if(!s.items.length)return '';var t=s.group!==g?'<h2>'+e(g=s.group)+'</h2>':'';return t+'<a href="#/p/'+i+'"'+(cur===i?' aria-current="page"':'')+'>'+e(short(s.name))+' <span>'+bn(s.items.length)+'</span></a>'}).join('');
}
function list(k){
 var base=k<0?A:S[k].items,cats={};
 base.forEach(function(a){cats[a.c]=(cats[a.c]||0)+1});
 if(st.c&&!cats[st.c])st.c='';
 main.innerHTML='<h1>'+(k<0?'সব খবর':e(S[k].name))+'</h1><div class="tools"><input id="q" type="search" aria-label="খবর খুঁজুন" placeholder="খবর খুঁজুন: নাম, জায়গা বা বিষয়" value="'+e(st.q)+'"><select id="c" aria-label="বিভাগ"><option value="">সব বিভাগ</option>'+
 Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).map(function(c){return '<option value="'+e(c)+'"'+(c===st.c?' selected':'')+'>'+e(c)+' ('+bn(cats[c])+')</option>'}).join('')+'</select></div><p class="count" role="status"></p><div id="rows"></div>'+
 (k>=0&&S[k].src?'<p><a href="#/s/'+k+'">এই সময়কালের সব সূত্র দেখুন</a></p>':'');
 function rows(){
  var w=norm(st.q).split(/\s+/).filter(Boolean);
  var r=base.filter(function(a){return(!st.c||a.c===st.c)&&w.every(function(x){return a.x.indexOf(x)>-1})});
  main.querySelector('.count').textContent=r.length?bn(r.length)+'টি খবর':'কোনো খবর মেলেনি। অন্য শব্দ দিয়ে খুঁজুন বা বিভাগ বদলান।';
  document.getElementById('rows').innerHTML=r.slice(0,st.n).map(function(a){return '<div class="row"><time>'+e(a.d)+'</time><div><h2><a href="#/n/'+a.id+'">'+e(a.t)+'</a></h2><span class="cat">'+e(a.c)+(a.p?', '+e(a.p):'')+'</span><p>'+a.l+'</p></div></div>'}).join('')+(r.length>st.n?'<button id="more" type="button">আরও খবর দেখুন</button>':'');
  var m=document.getElementById('more');if(m)m.onclick=function(){st.n+=40;rows()};
 }
 document.getElementById('q').oninput=function(){st.q=this.value;st.n=40;rows()};
 document.getElementById('c').onchange=function(){st.c=this.value;st.n=40;rows()};
 rows();
}
function host(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(x){return u}}
function article(a){
 var L=S[a.k].items,i=L.indexOf(a),p=L[i-1],n=L[i+1];
 main.innerHTML='<article><p><a href="#/p/'+a.k+'">'+e(S[a.k].name)+'</a></p><h1>'+e(a.t)+'</h1><p class="meta"><b>'+e(a.d)+'</b>'+(a.p?', '+e(a.p):'')+'<br>বিভাগ: '+e(a.c)+'</p><div class="body">'+a.b+'</div><div class="links"><h2>সূত্র</h2>'+
 (a.s.length?'<ul>'+a.s.map(function(u){return '<li><a target="_blank" rel="noopener noreferrer" href="'+e(u)+'">'+e(host(u))+'</a></li>'}).join('')+'</ul>':(S[a.k].src?'<p><a href="#/s/'+a.k+'">এই সময়কালের সব সূত্র দেখুন</a></p>':''))+'</div><div class="pn">'+(p?'<a href="#/n/'+p.id+'">আগের: '+e(p.t)+'</a>':'<span></span>')+(n?'<a href="#/n/'+n.id+'">পরের: '+e(n.t)+'</a>':'')+'</div></article>';
}
var first=true,last=-2;
function show(k){if(k!==last){st.q='';st.c='';st.n=40;last=k}list(k)}
function route(){
 var m=location.hash.match(/^#\/(p|n|s)\/(\w+)$/),k=-1,title='';
 if(location.hash==='#main'){main.focus();return}
 if(m&&m[1]==='n'&&byId[m[2]]){var a=byId[m[2]];k=a.k;article(a);title=a.t}
 else if(m&&S[+m[2]]&&m[1]!=='n'){k=+m[2];title=S[k].name;
  if(m[1]==='s'){main.innerHTML='<p><a href="#/p/'+k+'">'+e(title)+'</a></p><h1>সূত্র</h1><div class="src">'+S[k].src+'</div>'}
  else show(k)}
 else show(-1);
 document.title=(title?title+' | ':'')+'সংবাদ বাংলাদেশ';drawNav(k);
 if(!first){scrollTo(0,0);main.focus({preventScroll:true})}first=false;
}
var live=document.querySelector('#live span'),rb=document.getElementById('refresh'),D={},busy=false,lastRun=0;
function build(){
 S=[];A=[];byId={};
 DOCS.forEach(function(d){(D[d.key]||[]).forEach(function(s){
  var k=S.length;S.push({name:s.name,src:s.src,items:s.items,group:d.group,key:d.key});
  s.items.forEach(function(a){a.k=k;a.x=norm([a.t,a.d,a.p,a.c,a.b.replace(/<[^>]+>/g,' ')].join(' '));A.push(a);byId[a.id]=a});
 })});
}
var sig=function(x){return JSON.stringify(x,function(k,v){return k==='k'||k==='x'?undefined:v})};
function count(x){return x.reduce(function(n,s){return n+s.items.length},0)}
function redraw(){
 var y=scrollY,f=document.activeElement,q=f&&f.id==='q'?f.selectionStart:-1,here=location.hash.match(/^#\/([ps])\/(\d+)$/),old=here&&S[+here[2]];
 build();
 if(old){var ni=-1;S.forEach(function(s,i){if(s.key===old.key&&s.name===old.name)ni=i});
  if(ni>=0&&ni!==+here[2]){if(last===+here[2])last=ni;history.replaceState(null,'','#/'+here[1]+'/'+ni)}}
 first=true;route();scrollTo(0,y);
 if(q>=0){var n=document.getElementById('q');if(n){n.focus({preventScroll:true});n.setSelectionRange(q,q)}}
}
function get(u,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms);
 return fetch(u,{cache:'no-store',credentials:'omit',signal:c.signal}).then(function(r){if(!r.ok)throw 0;return r.text()}).finally(function(){clearTimeout(t)})}
function clock(){return new Date().toLocaleTimeString('bn-BD',{hour:'numeric',minute:'2-digit'})}
function refresh(){
 if(busy)return;busy=true;rb.disabled=true;lastRun=Date.now();
 var left=DOCS.length,bad=0;
 var say=function(){live.textContent='Google Doc থেকে নতুন তথ্য আনা হচ্ছে, বাকি '+bn(left)+'টি ডক'};say();
 Promise.all(DOCS.map(function(d){
  return get('https://docs.google.com/document/d/'+d.id+'/export?format=md',90000).then(function(t){
   var p=parseDoc(t,d.key);
   if(!p.length||(!count(p)&&count(D[d.key]||[])>3))throw 0;
   if(sig(p)!==sig(D[d.key]||[])){D[d.key]=p;redraw()}
  }).catch(function(){bad++}).then(function(){left--;if(left)say()});
 })).then(function(){busy=false;rb.disabled=false;
  live.textContent=bad?bn(bad)+'টি ডক এখন পড়া যায়নি, সেগুলোর জমা রাখা কপি দেখানো হচ্ছে।':'সব খবর Google Doc-এর সঙ্গে মিলিয়ে নেওয়া হয়েছে: '+clock()});
}
rb.onclick=refresh;
document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-lastRun>300000)refresh()});
setInterval(function(){if(!document.hidden)refresh()},600000);
var host0=location.hostname.match(/^([^.]+)\.github\.io$/),repo=location.pathname.split('/')[1];
Promise.all(DOCS.map(function(d){
 var local=function(){return get(d.key+'.txt',30000)};
 return (host0&&repo?get('https://raw.githubusercontent.com/'+host0[1]+'/'+repo+'/main/'+d.key+'.txt',12000).catch(local):local()).then(function(t){D[d.key]=parseDoc(t,d.key)}).catch(function(){D[d.key]=[]});
})).then(function(){build();addEventListener('hashchange',route);
 if(A.length)route();
 refresh();
});
})();
