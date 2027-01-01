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
var shell=document.querySelector('.shell'),cats=document.getElementById('cats'),ORDER=['ব্লগ','এআই','স্বাস্থ্য','পরামর্শ','ইসলাম','ধর্ম ও ইতিহাস','রাজনীতি','আইন ও অপরাধ','অর্থনীতি','আন্তর্জাতিক','খেলাধুলা','শিক্ষা','দুর্যোগ','দুর্ঘটনা','মুক্তিযুদ্ধ','জুলাই ২০২৪','সংস্কৃতি'];
document.getElementById('today').textContent=new Date().toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dhaka'});
document.getElementById('find').onsubmit=function(ev){ev.preventDefault();var v=document.getElementById('fq').value;if(location.hash!=='#/all')location.hash='#/all';last=-1;st={q:v,c:'',n:40};mode='all';list(-1);main.focus({preventScroll:true});scrollTo(0,0)};
var mode='home',R=[];
function pic(a){return a.g?'<img class="pic" loading="lazy" src="'+a.g+'" alt="">':''}
function tag(a){return a.f?'<span class="tag">কাল্পনিক</span>':''}
function card(a,o){o=o||{};return '<div class="card'+(o.lead?' lead':'')+'"><a href="#/n/'+a.id+'">'+(o.nopic?'':pic(a))+'<h3>'+tag(a)+e(a.t)+'</h3>'+(o.text?'<p>'+a.l+'</p>':'')+'<span class="d">'+e(a.d)+'</span></a></div>'}
function names(){var c={};A.forEach(function(a){c[a.c]=(c[a.c]||0)+1});return ORDER.filter(function(x){return c[x]}).concat(Object.keys(c).filter(function(x){return ORDER.indexOf(x)<0}))}
function drawCats(cur){cats.innerHTML='<a href="#/"'+(cur===''?' aria-current="page"':'')+'>প্রচ্ছদ</a><a href="#/all"'+(cur==='*'?' aria-current="page"':'')+'>সব খবর</a>'+names().map(function(c){return '<a href="#/c/'+encodeURIComponent(c)+'"'+(c===cur?' aria-current="page"':'')+'>'+e(c)+'</a>'}).join('')}
var drawer=document.getElementById('drawer'),gnav=document.getElementById('groups'),grp=null;
function groups(){var n=names(),seen={},G=GROUPS.map(function(g){g.cats.forEach(function(c){seen[c]=1});return {name:g.name,cats:g.cats.filter(function(c){return n.indexOf(c)>-1})}});
 var rest=n.filter(function(c){return !seen[c]});if(rest.length)G.push({name:'অন্যান্য',cats:rest});return G.filter(function(g){return g.cats.length})}
function drawMenu(){
 var cnt={},H=location.hash,li=function(h,t,n){return '<li><a href="'+h+'"'+(H===h?' aria-current="page"':'')+'>'+e(t)+' <span>'+bn(n)+'</span></a></li>'};
 A.forEach(function(a){cnt[a.c]=(cnt[a.c]||0)+1});
 var box=function(t,b,open){return '<details'+(open?' open':'')+'><summary>'+e(t)+'</summary><ul>'+b+'</ul></details>'};
 var h='<ul class="flat"><li><a href="#/"'+(H===''||H==='#/'?' aria-current="page"':'')+'>প্রচ্ছদ</a></li>'+li('#/all','সব খবর',A.length)+'</ul><h2>বিষয়</h2>';
 groups().forEach(function(g){var u='#/g/'+encodeURIComponent(g.name),b=g.cats.map(function(c){return li('#/c/'+encodeURIComponent(c),c,cnt[c])}).join('')+(g.cats.length>1?li(u,'এই গ্রুপের সব খবর',g.cats.reduce(function(n,c){return n+cnt[c]},0)):'');h+=box(g.name,b,b.indexOf('aria-current')>-1)});
 h+='<h2>সময় ও সংকলন</h2>';var T=[];S.forEach(function(s,i){if(!s.items.length)return;var g=T.filter(function(x){return x.n===s.group})[0];if(!g)T.push(g={n:s.group,b:''});g.b+=li('#/p/'+i,short(s.name),s.items.length)});
 gnav.innerHTML=h+T.map(function(g){return box(g.n,g.b,g.b.indexOf('aria-current')>-1)}).join('');
}
document.getElementById('menu').onclick=function(){drawMenu();drawer.showModal();drawer.scrollTop=0};
document.getElementById('shut').onclick=function(){drawer.close()};
drawer.addEventListener('click',function(ev){if(ev.target===drawer||ev.target.closest('a'))drawer.close()});
function home(){
 var used={},take=function(L,n){return L.filter(function(a){return !used[a.id]}).slice(0,n).map(function(a){used[a.id]=1;return a})};
 var P=R.filter(function(a){return a.g}),by=[],g={};P.forEach(function(a){(g[a.c]=g[a.c]||[]).push(a)});
 for(var i=0;i<20;i++)Object.keys(g).forEach(function(c){if(g[c][i])by.push(g[c][i])});
 var lead=take(by.concat(R),1),right=take(by.concat(R),2),left=take(R.filter(function(a){return !a.g}),4),strip=take(by.concat(R),4),more=take(P,4);
 var h='<h1 class="skip">সংবাদ বাংলাদেশ</h1><div class="front"><div class="col">'+left.map(function(a){return card(a)}).join('')+'</div><div class="lead">'+lead.map(function(a){return card(a,{lead:1,text:1})}).join('')+'</div><div class="col">'+right.map(function(a){return card(a)}).join('')+'</div></div><section class="sec"><h2>আরও খবর</h2><div class="four'+(strip.concat(more).length%4?' three':'')+'">'+strip.concat(more).map(function(a){return card(a)}).join('')+'</div></section>';
 names().forEach(function(c){var L=take(R.filter(function(a){return a.c===c}),4);if(L.length>2)h+='<section class="sec"><h2><a href="#/c/'+encodeURIComponent(c)+'">'+e(c)+'</a></h2><div class="four">'+L.map(function(a){return card(a,{text:!a.g})}).join('')+'</div></section>'});
 h+='<section class="sec"><h2>সময় ধরে আর্কাইভ</h2><div class="eras">'+S.map(function(s,i){return s.items.length&&s.key!=='islam'?'<a href="#/p/'+i+'">'+e(short(s.name))+'</a>':''}).join('')+'</div></section>';
 main.innerHTML=h;
}
function drawNav(cur){
 var g='';
 nav.innerHTML='<a href="#/all"'+(cur===-1?' aria-current="page"':'')+'>সব খবর <span>'+bn(A.length)+'</span></a>'+
 S.map(function(s,i){if(!s.items.length)return '';var t=s.group!==g?'<h2>'+e(g=s.group)+'</h2>':'';return t+'<a href="#/p/'+i+'"'+(cur===i?' aria-current="page"':'')+'>'+e(short(s.name))+' <span>'+bn(s.items.length)+'</span></a>'}).join('');
}
function list(k){
 var base=mode==='grp'?R.filter(function(a){return grp.cats.indexOf(a.c)>-1}):mode==='cat'?R.filter(function(a){return a.c===cat}):k<0?R:S[k].items,cats={};
 base.forEach(function(a){cats[a.c]=(cats[a.c]||0)+1});
 if(st.c&&!cats[st.c])st.c='';
 main.innerHTML='<h1>'+(mode==='grp'?e(grp.name):mode==='cat'?e(cat):k<0?'সব খবর':e(S[k].name))+'</h1><div class="tools"><input id="q" type="search" aria-label="খবর খুঁজুন" placeholder="খবর খুঁজুন: নাম, জায়গা বা বিষয়" value="'+e(st.q)+'"><select id="c" aria-label="বিভাগ"><option value="">সব বিভাগ</option>'+
 Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).map(function(c){return '<option value="'+e(c)+'"'+(c===st.c?' selected':'')+'>'+e(c)+' ('+bn(cats[c])+')</option>'}).join('')+'</select></div><p class="count" role="status"></p><div id="rows"></div>'+
 (k>=0&&S[k].src?'<p><a href="#/s/'+k+'">এই সময়কালের সব সূত্র দেখুন</a></p>':'');
 function rows(){
  var w=norm(st.q).split(/\s+/).filter(Boolean);
  var r=base.filter(function(a){return(!st.c||a.c===st.c)&&w.every(function(x){return a.x.indexOf(x)>-1})});
  main.querySelector('.count').textContent=r.length?bn(r.length)+'টি খবর':'কোনো খবর মেলেনি। অন্য শব্দ দিয়ে খুঁজুন বা বিভাগ বদলান।';
  document.getElementById('rows').innerHTML=r.slice(0,st.n).map(function(a){return '<div class="row'+(a.g?' has':'')+'"><time>'+e(a.d)+'</time><div><h2><a href="#/n/'+a.id+'">'+tag(a)+e(a.t)+'</a></h2><span class="cat">'+e(a.c)+(a.p?', '+e(a.p):'')+'</span><p>'+a.l+'</p></div>'+pic(a)+'</div>'}).join('')+(r.length>st.n?'<button id="more" type="button">আরও খবর দেখুন</button>':'');
  var m=document.getElementById('more');if(m)m.onclick=function(){st.n+=40;rows()};
 }
 document.getElementById('q').oninput=function(){st.q=this.value;st.n=40;rows()};
 document.getElementById('c').onchange=function(){st.c=this.value;st.n=40;rows()};
 rows();
}
function host(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(x){return u}}
function article(a){
 var L=S[a.k].items,i=L.indexOf(a),p=L[i-1],n=L[i+1];
 main.innerHTML='<article><p><a href="#/p/'+a.k+'">'+e(S[a.k].name)+'</a></p><h1>'+tag(a)+e(a.t)+'</h1><p class="meta"><b>'+e(a.d)+'</b>'+(a.p?', '+e(a.p):'')+'<br>বিভাগ: '+e(a.c)+'</p>'+(a.f?'<p class="note">এটি কাল্পনিক লেখা। চরিত্র, জায়গা ও ঘটনা বানানো।</p>':'')+(a.g?'<figure class="pic-main"><img src="'+a.g+'" alt="'+e(a.cap)+'">'+(a.cap?'<figcaption>'+e(a.cap)+'</figcaption>':'')+'</figure>':'')+'<div class="body">'+a.b+'</div><div class="links">'+(a.s.length||S[a.k].src?'<h2>সূত্র</h2>':'')+
 (a.s.length?'<ul>'+a.s.map(function(u){return '<li><a target="_blank" rel="noopener noreferrer" href="'+e(u)+'">'+e(host(u))+'</a></li>'}).join('')+'</ul>':(S[a.k].src?'<p><a href="#/s/'+a.k+'">এই সময়কালের সব সূত্র দেখুন</a></p>':''))+'</div><div class="pn">'+(p?'<a href="#/n/'+p.id+'">আগের: '+e(p.t)+'</a>':'<span></span>')+(n?'<a href="#/n/'+n.id+'">পরের: '+e(n.t)+'</a>':'')+'</div></article><section class="sec"><h2><a href="#/c/'+encodeURIComponent(a.c)+'">'+e(a.c)+': আরও খবর</a></h2><div class="four">'+R.filter(function(x){return x.c===a.c&&x!==a}).slice(0,4).map(function(x){return card(x)}).join('')+'</div></section>';
}
var first=true,last=-2;
function show(k){if(k!==last){st.q='';st.c='';st.n=40;last=k}list(typeof k==='number'?k:-1)}
var cat='';
function route(){
 var H=location.hash,m=H.match(/^#\/(p|n|s|c|g)\/(.+)$/),k=-1,title='',cur='';
 if(H==='#main'){main.focus();return}
 mode='home';
 if(m&&m[1]==='n'&&byId[m[2]]){var a=byId[m[2]];mode='art';k=a.k;cur=a.c;article(a);title=a.t}
 else if(m&&m[1]==='c'){mode='cat';try{cat=decodeURIComponent(m[2])}catch(x){cat=m[2]}cur=cat;title=cat;show('c:'+cat)}
 else if(m&&m[1]==='g'&&(grp=groups().filter(function(g){try{return g.name===decodeURIComponent(m[2])}catch(x){return false}})[0])){mode='grp';cur=null;title=grp.name;show('g:'+title)}
 else if(m&&S[+m[2]]&&/[ps]/.test(m[1])){k=+m[2];title=S[k].name;mode='per';
  if(m[1]==='s')main.innerHTML='<p><a href="#/p/'+k+'">'+e(title)+'</a></p><h1>সূত্র</h1><div class="src">'+S[k].src+'</div>';
  else show(k)}
 else if(H==='#/all'){mode='all';cur='*';title='সব খবর';show(-1)}
 else home();
 shell.classList.toggle('wide',mode==='home'||mode==='cat'||mode==='grp');drawCats(mode==='per'?null:cur);
 document.title=(title?title+' | ':'')+'সংবাদ বাংলাদেশ';drawNav(mode==='art'||mode==='per'?k:-1);
 if(!first){scrollTo(0,0);main.focus({preventScroll:true})}first=false;
}
var live=document.querySelector('#live span'),rb=document.getElementById('refresh'),D={},busy=false,lastRun=0;
function build(){
 S=[];A=[];byId={};
 DOCS.forEach(function(d){(D[d.key]||[]).forEach(function(s){
  var k=S.length;S.push({name:s.name,src:s.src,items:s.items,group:d.group,key:d.key});
  s.items.forEach(function(a){a.k=k;a.x=norm([a.t,a.d,a.p,a.c,a.b.replace(/<[^>]+>/g,' ')].join(' '));A.push(a);byId[a.id]=a});
 })});
 // নতুন ডক যেমন আছে তেমন, পুরোনো আর্কাইভ শেষের খবর আগে
 var N=[],O=[];DOCS.forEach(function(d){var I=[];S.forEach(function(s){if(s.key===d.key)I=I.concat(s.items)});/^new/.test(d.key)?N=N.concat(I):O=O.concat(d.key==='islam'?I:I.slice().reverse())});R=N.concat(O);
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
