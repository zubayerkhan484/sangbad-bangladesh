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
 nav.innerHTML='<a href="#/"'+(cur===-1?' aria-current="page"':'')+'>সব খবর <span>'+bn(A.length)+'</span></a>'+
 S.map(function(s,i){return '<a href="#/p/'+i+'"'+(cur===i?' aria-current="page"':'')+'>'+e(short(s.name))+' <span>'+bn(s.items.length)+'</span></a>'}).join('');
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
  document.getElementById('rows').innerHTML=r.slice(0,st.n).map(function(a){return '<div class="row"><time>'+e(a.d)+'</time><div><h2><a href="#/n/'+a.id+'">'+e(a.t)+'</a></h2><span class="cat">'+e(a.c)+(a.p?', '+e(a.p):'')+'</span><p>'+e(a.l)+'</p></div></div>'}).join('')+(r.length>st.n?'<button id="more" type="button">আরও খবর দেখুন</button>':'');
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
fetch('data.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
 S=d.sections;S.forEach(function(s,k){s.items.forEach(function(a){a.k=k;a.x=norm([a.t,a.d,a.p,a.c,a.b.replace(/<[^>]+>/g,' ')].join(' '));A.push(a);byId[a.id]=a})});
 addEventListener('hashchange',route);route();
}).catch(function(){main.innerHTML='<p>খবর আনা যায়নি। ইন্টারনেট সংযোগ দেখে পাতাটি আবার খুলুন।</p>'});
})();
