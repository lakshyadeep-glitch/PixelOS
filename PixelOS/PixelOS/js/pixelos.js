/* PixelOS - a Windows 98 style desktop that runs in your browser. MIT License. */
(function(){
var KEY='pixelos.fs',area=q('#area'),tasks=q('#tasks'),zc=10,WL=[],act=null,fs=null;
function q(s,r){return (r||document).querySelector(s)}
function el(t,c,p,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;if(p)p.appendChild(e);return e}
function btn(t,p){return el('button','',p,t)}
function dbl(e,fn){var t=0;e.addEventListener('click',function(ev){var n=Date.now();if(n-t<450){t=0;fn(ev)}else t=n})}

/* file system */
function seed(){var f=function(d){return{t:'f',d:d}},d=function(c){return{t:'d',c:c||{}}};
  return d({'My Documents':d({'readme.txt':f('Welcome to PixelOS!\n\nThis is a tiny desktop that runs inside your browser.\n\n- Double-click icons to open them.\n- Drag windows by their blue title bar.\n- Use My Computer to make folders and files.\n- Open the Browser to visit pages (some sites block embedding).\n- Your files are saved in this browser.\n\nHave fun!'),'todo.txt':f('1. Build something cool\n2. Push it to GitHub'),'Pictures':d()}),'Windows':d({'system.ini':f('[boot]\nshell=pixelos.exe')}),'Program Files':d()})}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(fs))}catch(e){}}
try{fs=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!fs||fs.t!=='d'){fs=seed();persist()}
function get(p){var n=fs;for(var i=0;i<p.length;i++){if(!n||n.t!=='d'||!n.c[p[i]])return null;n=n.c[p[i]]}return n}
function refreshAll(){WL.forEach(function(w){if(w.refresh)w.refresh()})}

/* window manager */
function open(o){
  var w={min:false,max:false},e=el('div','win rz',area);
  w.el=e;
  var aw=area.clientWidth,ah=area.clientHeight,W0=Math.min(o.w,aw-6),H0=Math.min(o.h,ah-6);
  e.style.width=W0+'px';e.style.height=H0+'px';
  var off=(WL.length%8)*26,L=o.center?(aw-W0)/2:30+off,T=o.center?(ah-H0)/2.5:20+off;
  e.style.left=Math.max(0,Math.min(L,aw-W0))+'px';e.style.top=Math.max(0,Math.min(T,ah-H0))+'px';
  var bar=el('div','tbar',e);el('span','',bar,o.icon);var tt=el('span','tt',bar,o.title);
  if(!o.nt){var mn=btn('_',bar);mn.className='tbtn';mn.setAttribute('aria-label','Minimize');mn.onclick=function(){minimize(w)};
    var mx=btn('□',bar);mx.className='tbtn';mx.setAttribute('aria-label','Maximize');mx.onclick=function(){toggleMax(w)};dbl(bar,function(ev){if(!ev.target.closest('.tbtn'))toggleMax(w)})}
  var cl=btn('×',bar);cl.className='tbtn';cl.setAttribute('aria-label','Close');cl.onclick=function(){w.close()};
  w.body=el('div','wbody',e);
  w.setTitle=function(t){tt.textContent=t;if(w.tk)w.tk.textContent=o.icon+' '+t};
  if(!o.nt){w.tk=btn(o.icon+' '+o.title,tasks);w.tk.className='tk rz';w.tk.onclick=function(){if(w.min)focus(w);else if(act===w)minimize(w);else focus(w)}}
  w.close=function(){if(w.onclose)w.onclose();e.remove();if(w.tk)w.tk.remove();WL=WL.filter(function(x){return x!==w});if(act===w){act=null;var top=WL.filter(function(x){return !x.min}).sort(function(a,b){return a.el.style.zIndex-b.el.style.zIndex}).pop();if(top)focus(top)}};
  e.addEventListener('pointerdown',function(){if(act!==w)focus(w)},true);
  bar.addEventListener('pointerdown',function(ev){
    if(ev.target.closest('.tbtn')||w.max)return;
    var sx=ev.clientX-e.offsetLeft,sy=ev.clientY-e.offsetTop;bar.setPointerCapture(ev.pointerId);
    function mv(m){e.style.left=Math.max(-e.offsetWidth+70,Math.min(m.clientX-sx,area.clientWidth-70))+'px';e.style.top=Math.max(0,Math.min(m.clientY-sy,area.clientHeight-24))+'px'}
    function up(){bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up)}
    bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);
  });
  WL.push(w);focus(w);
  if(o.build)o.build(w.body,w);
  return w;
}
function focus(w){
  if(w.min){w.min=false;w.el.style.display='flex'}
  w.el.style.zIndex=++zc;act=w;
  WL.forEach(function(x){x.el.classList.toggle('on',x===w);if(x.tk)x.tk.classList.toggle('dn',x===w)});
}
function minimize(w){w.min=true;w.el.style.display='none';if(w.tk)w.tk.classList.remove('dn');if(act===w){act=null;var top=WL.filter(function(x){return !x.min}).sort(function(a,b){return a.el.style.zIndex-b.el.style.zIndex}).pop();if(top)focus(top)}}
function toggleMax(w){w.max=!w.max;w.el.classList.toggle('max',w.max)}
function dlg(title,msg,input,btns,cb){
  open({title:title,icon:'💬',w:320,h:input!=null?150:125,nt:1,center:1,build:function(b,w){
    b.style.padding='10px';el('div','',b,msg);var i=null;
    if(input!=null){i=el('input','sk inp',b);i.value=input;setTimeout(function(){i.focus();i.select()},30)}
    var r=el('div','brow',b);
    btns.forEach(function(l){var x=btn(l,r);x.style.minWidth='70px';x.onclick=function(){var v=i?i.value.trim():'';w.close();if(cb)cb(l,v)}});
    if(i)i.onkeydown=function(e){if(e.key==='Enter')r.firstChild.click();else if(e.key==='Escape')r.lastChild.click()};
  }});
}
function note(msg){dlg('PixelOS',msg,null,['OK'])}
function validName(par,n){
  if(!n||/[\\\/:*?"<>|]/.test(n)){note('Names cannot be empty or contain \\ / : * ? " < > |');return false}
  if(par.c[n]){note('"'+n+'" already exists here.');return false}return true;
}

/* File Explorer */
function explorer(path){
  open({title:'My Computer',icon:'📁',w:520,h:360,build:function(b,w){
    var p=(path||[]).slice(),sel=null;
    var tools=el('div','tools',b),up=btn('⬆ Up',tools),nf=btn('New Folder',tools),nt=btn('New File',tools),del=btn('Delete',tools);
    var addr=el('div','addr sk',b),list=el('div','list sk',b),st=el('div','status',b);
    function render(){
      var n=get(p);if(!n){p=[];n=fs}
      list.textContent='';sel=null;addr.textContent='C:\\'+p.join('\\');
      w.setTitle(p.length?p[p.length-1]:'My Computer');
      var keys=Object.keys(n.c).sort(function(a,c){var da=n.c[a].t==='d',dc=n.c[c].t==='d';return da!==dc?(da?-1:1):a.localeCompare(c)});
      keys.forEach(function(k){
        var it=el('div','item',list),f=n.c[k].t==='f';
        el('i','',it,f?'📄':'📁');el('span','',it,k);
        it.onclick=function(){q('.item.s',list)&&q('.item.s',list).classList.remove('s');it.classList.add('s');sel=k};
        dbl(it,function(){if(f)notepad(p.concat(k));else{p=p.concat(k);render()}});
      });
      st.textContent=keys.length+' object(s)';
    }
    up.onclick=function(){if(p.length){p.pop();render()}};
    nf.onclick=function(){dlg('New Folder','Folder name:','New Folder',['OK','Cancel'],function(l,v){var n=get(p);if(l==='OK'&&validName(n,v)){n.c[v]={t:'d',c:{}};persist();refreshAll()}})};
    nt.onclick=function(){dlg('New File','File name:','New File.txt',['OK','Cancel'],function(l,v){var n=get(p);if(l==='OK'&&validName(n,v)){n.c[v]={t:'f',d:''};persist();refreshAll()}})};
    del.onclick=function(){if(!sel)return note('Click an item first, then press Delete.');var s=sel;dlg('Confirm Delete','Are you sure you want to delete "'+s+'"?',null,['Yes','No'],function(l){if(l==='Yes'){delete get(p).c[s];persist();refreshAll()}})};
    w.refresh=render;render();
  }});
}

/* Notepad */
function notepad(path,dir){
  open({title:'Untitled',icon:'📝',w:440,h:320,build:function(b,w){
    var cur=path,mb=el('div','menu',b),sv=btn('Save',mb),sa=btn('Save As...',mb),ta=el('textarea','sk npta',b);
    ta.spellcheck=false;ta.setAttribute('aria-label','Text');
    var n0=cur&&get(cur);if(cur&&!n0)cur=null;if(n0&&n0.t==='f')ta.value=n0.d;
    function title(){w.setTitle((cur?cur[cur.length-1]:'Untitled')+' - Notepad')}
    function write(p){var par=get(p.slice(0,-1)),ex=par.c[p[p.length-1]];if(ex&&ex.t==='d')return note('That name is a folder.');par.c[p[p.length-1]]={t:'f',d:ta.value};cur=p;persist();title();refreshAll()}
    function saveAs(){dlg('Save As','File name:',cur?cur[cur.length-1]:'untitled.txt',['OK','Cancel'],function(l,v){if(l!=='OK')return;if(!v||/[\\\/:*?"<>|]/.test(v))return note('Invalid file name.');write((cur?cur.slice(0,-1):(dir||['My Documents'])).concat(v))})}
    sv.onclick=function(){cur?write(cur):saveAs()};sa.onclick=saveAs;
    ta.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();sv.onclick()}});
    title();if(!cur)ta.focus();
  }});
}

/* Calculator */
function calc(){
  open({title:'Calculator',icon:'🧮',w:240,h:310,build:function(b){
    var d=el('div','cdisp sk',b),g=el('div','cgrid',b),buf='',done=false;
    function show(){d.textContent=buf||'0'}
    ['C','⌫','%','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','^','='].forEach(function(k){
      var x=btn(k,g);x.onclick=function(){
        if(k==='C')buf='';else if(k==='⌫')buf=buf.slice(0,-1);
        else if(k==='='){var ex=buf.replace(/\^/g,'**');if(!ex)return;try{if(!/^[0-9+\-*\/().%\s]+$/.test(ex))throw 0;var v=Function('"use strict";return ('+ex+')')();if(!isFinite(v))throw 0;buf=String(parseFloat(v.toFixed(10)));done=true}catch(e){buf='Error';done=true}}
        else{if(done&&/[0-9.]/.test(k)||buf==='Error')buf='';done=false;buf+=k}
        show();
      }
    });show();
  }});
}

/* Paint */
function paint(){
  open({title:'untitled - Paint',icon:'🎨',w:500,h:380,build:function(b){
    var pal=el('div','pal',b),col='#000',size=3,wrap=el('div','sk',b);
    wrap.style.cssText='flex:1;overflow:auto;padding:0';
    var cv=el('canvas','',wrap);cv.width=640;cv.height=400;cv.setAttribute('aria-label','Drawing canvas');
    var cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,640,400);cx.lineCap='round';
    ['#000','#808080','#ff0000','#ff8800','#ffee00','#00aa00','#0066ff','#8800cc','#fff'].forEach(function(c){var s=btn('',pal);s.className='sw rz';s.style.background=c;s.setAttribute('aria-label','Color '+c);s.onclick=function(){col=c}});
    var th=btn('Thin',pal),tk=btn('Thick',pal),cl=btn('Clear',pal);
    th.onclick=function(){size=3};tk.onclick=function(){size=10};cl.onclick=function(){cx.fillStyle='#fff';cx.fillRect(0,0,640,400)};
    var down=false;function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
    cv.onpointerdown=function(e){down=true;cv.setPointerCapture(e.pointerId);var p=pos(e);cx.strokeStyle=col;cx.lineWidth=size;cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(p[0]+.1,p[1]);cx.stroke()};
    cv.onpointermove=function(e){if(!down)return;var p=pos(e);cx.lineTo(p[0],p[1]);cx.stroke()};
    cv.onpointerup=function(){down=false};
  }});
}

/* Snake */
function snake(){
  open({title:'Snake',icon:'🐍',w:386,h:440,build:function(b,w){
    var N=20,Z=18,st=el('div','status',b,'Score 0 - arrow keys or WASD'),cv=el('canvas','sk',b),cx,S,tk;
    cv.width=cv.height=N*Z;cx=cv.getContext('2d');cv.style.margin='0 auto';
    var rs=btn('New Game',b);rs.style.alignSelf='center';
    function food(){do{S.f={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)}}while(S.b.some(function(c){return c.x===S.f.x&&c.y===S.f.y}))}
    function start(){S={b:[{x:10,y:10},{x:9,y:10},{x:8,y:10}],d:{x:1,y:0},nd:{x:1,y:0},s:0,over:false};food();clearInterval(tk);tk=setInterval(step,115);draw()}
    function step(){
      if(S.over||w.min)return;S.d=S.nd;var h={x:S.b[0].x+S.d.x,y:S.b[0].y+S.d.y};
      if(h.x<0||h.y<0||h.x>=N||h.y>=N||S.b.some(function(c){return c.x===h.x&&c.y===h.y})){S.over=true;st.textContent='Game over - score '+S.s;draw();return}
      S.b.unshift(h);if(h.x===S.f.x&&h.y===S.f.y){S.s++;food();st.textContent='Score '+S.s}else S.b.pop();draw();
    }
    function draw(){cx.fillStyle='#000';cx.fillRect(0,0,N*Z,N*Z);cx.fillStyle='#f33';cx.fillRect(S.f.x*Z+2,S.f.y*Z+2,Z-4,Z-4);S.b.forEach(function(c,i){cx.fillStyle=i?'#0c0':'#ff0';cx.fillRect(c.x*Z+1,c.y*Z+1,Z-2,Z-2)})}
    var M={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
    function key(e){if(act!==w)return;var m=M[e.key.toLowerCase()];if(m){e.preventDefault();if(m[0]!==-S.d.x||m[1]!==-S.d.y)S.nd={x:m[0],y:m[1]}}}
    var tx,ty;cv.addEventListener('pointerdown',function(e){tx=e.clientX;ty=e.clientY});
    cv.addEventListener('pointerup',function(e){var dx=e.clientX-tx,dy=e.clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;var m=Math.abs(dx)>Math.abs(dy)?[dx>0?1:-1,0]:[0,dy>0?1:-1];if(m[0]!==-S.d.x||m[1]!==-S.d.y)S.nd={x:m[0],y:m[1]}});
    document.addEventListener('keydown',key);rs.onclick=start;
    w.onclose=function(){clearInterval(tk);document.removeEventListener('keydown',key)};start();
  }});
}

/* Browser */
function browser(start){
  open({title:'Browser',icon:'🌐',w:640,h:440,build:function(b,w){
    var hs=[],hi=-1,tools=el('div','tools',b);tools.style.flexWrap='nowrap';
    var bk=btn('◀',tools),fw=btn('▶',tools),hm=btn('🏠',tools);
    bk.setAttribute('aria-label','Back');fw.setAttribute('aria-label','Forward');hm.setAttribute('aria-label','Home');
    var ad=el('input','sk inp',tools);ad.style.cssText='flex:1;margin:0;min-width:0';ad.setAttribute('aria-label','Address');ad.spellcheck=false;
    var go=btn('Go',tools),view=el('div','sk view',b),st=el('div','status',b);
    function norm(u){u=u.trim();if(!u)return 'pixel://home';if(/^pixel:\/\//i.test(u))return u.toLowerCase();if(/^https?:\/\//i.test(u))return u;if(/\s/.test(u)||u.indexOf('.')<0)return 'https://en.m.wikipedia.org/w/index.php?search='+encodeURIComponent(u);return 'https://'+u}
    function link(p,t,u){var a=el('a','',p,t);a.href='#';a.onclick=function(e){e.preventDefault();nav(u)};return a}
    function show(u){
      view.textContent='';st.textContent='';ad.value=u;
      w.setTitle((u.indexOf('pixel://')===0?u.slice(8):u.replace(/^https?:\/\//,'').split('/')[0])+' - Browser');
      var d;
      if(u==='pixel://home'){
        d=el('div','pg',view);el('h1','',d,'PixelOS Start Page');
        var r=el('div','tools',d),si=el('input','sk inp',r);si.style.cssText='flex:1;margin:0;min-width:0';si.placeholder='Search Wikipedia or type a web address';si.setAttribute('aria-label','Search');
        var sb=btn('Search',r);function ds(){nav(si.value)}sb.onclick=ds;si.onkeydown=function(e){if(e.key==='Enter')ds()};
        el('h3','',d,'Quick links');
        link(d,'Wikipedia','https://en.m.wikipedia.org');link(d,'Example Domain','https://example.com');link(d,'About PixelOS','pixel://about');link(d,'My Documents','pixel://files');
      }else if(u==='pixel://about'){
        d=el('div','pg',view);el('h1','',d,'About PixelOS');
        el('p','',d,'PixelOS is a tiny desktop that runs in your browser tab. It is built with plain HTML, CSS and JavaScript.');
        el('p','',d,'This browser shows internal pixel:// pages and tries to load real websites inside a frame. Many sites refuse to be shown inside other pages. Use the link under the page to open those in a real tab.');
        link(d,'Back to start page','pixel://home');
      }else if(u==='pixel://files'){
        d=el('div','pg',view);el('h1','',d,'My Documents');
        var n=get(['My Documents']),ks=n?Object.keys(n.c).filter(function(k){return n.c[k].t==='f'}).sort():[];
        if(!ks.length)el('p','',d,'No text files yet.');
        ks.forEach(function(k){var a=el('a','',d,'📄 '+k);a.href='#';a.onclick=function(e){e.preventDefault();notepad(['My Documents',k])}});
        link(d,'Back to start page','pixel://home');
      }else if(u.indexOf('pixel://')===0){
        d=el('div','pg',view);el('h1','',d,'Page not found');el('p','',d,u+' does not exist.');link(d,'Go to start page','pixel://home');
      }else{
        var f=el('iframe','',view);f.title='Web page';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups');f.src=u;
        st.textContent='Some sites refuse to appear inside other pages. ';
        var a=el('a','',st,'Open in a real tab');a.href=u;a.target='_blank';a.rel='noopener';a.style.cssText='color:#0000ee;user-select:auto';
      }
    }
    function nav(u,np){u=norm(u);hs=hs.slice(0,hi+1);hs.push(u);hi++;show(u)}
    bk.onclick=function(){if(hi>0){hi--;show(hs[hi])}};
    fw.onclick=function(){if(hi<hs.length-1){hi++;show(hs[hi])}};
    hm.onclick=function(){nav('pixel://home')};
    go.onclick=function(){nav(ad.value)};
    ad.onkeydown=function(e){if(e.key==='Enter')nav(ad.value)};
    ad.onfocus=function(){ad.select()};
    nav(start||'pixel://home');
  }});
}

/* desktop, start menu, boot */
var APPS=[['My Computer','💻',function(){explorer([])}],['My Documents','📁',function(){explorer(['My Documents'])}],['Notepad','📝',function(){notepad()}],['Calculator','🧮',calc],['Paint','🎨',paint],['Browser','🌐',function(){browser('pixel://home')}],['Snake','🐍',snake]];
var icons=q('#icons');
APPS.forEach(function(a){var d=el('div','ic',icons);d.tabIndex=0;el('i','',d,a[1]);el('span','',d,a[0]);
  d.onclick=function(e){e.stopPropagation();var s=q('.ic.s');if(s)s.classList.remove('s');d.classList.add('s')};dbl(d,a[2]);
  d.onkeydown=function(e){if(e.key==='Enter')a[2]()}});
area.addEventListener('click',function(e){if(e.target===area||e.target===icons){var s=q('.ic.s');if(s)s.classList.remove('s')}});
var sm=q('#sm'),smi=q('#smi');
APPS.forEach(function(a){var r=el('div','',smi);el('i','',r,a[1]);el('span','',r,a[0]);r.onclick=function(){sm.classList.remove('on');a[2]()}});
el('hr','',smi);
var sd=el('div','',smi);el('i','',sd,'⏻');el('span','',sd,'Shut Down...');
sd.onclick=function(){sm.classList.remove('on');dlg('Shut Down','Are you sure you want to shut down PixelOS?',null,['Yes','No'],function(l){if(l==='Yes')shutdown()})};
q('#start').onclick=function(e){e.stopPropagation();sm.classList.toggle('on')};
document.addEventListener('click',function(){sm.classList.remove('on')});
function shutdown(){
  WL.slice().forEach(function(w){w.close()});
  var o=el('div','',document.body);o.id='off';el('div','',o,"It's now safe to turn off\nyour computer.");el('div','',o,'(click anywhere to restart)');o.firstChild.style.whiteSpace='pre-line';
  o.onclick=function(){o.remove();startup()};
}
function clock(){q('#clk').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
setInterval(clock,1000);clock();
function startup(){
  var b=q('#boot');if(!b){b=el('div','',document.body);b.id='boot';el('div','',b,'PixelOS');var bb=el('div','bb',b);el('u','',bb)}
  b.style.display='flex';
  setTimeout(function(){b.style.display='none';explorerWelcome()},1600);
}
function explorerWelcome(){notepad(['My Documents','readme.txt'])}
startup();
})();
