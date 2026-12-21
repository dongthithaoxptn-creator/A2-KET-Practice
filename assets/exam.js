/* A2 Key for Schools – TEST (exam) mode.
   exam.html?code=N  — Listening first (30 min, the teacher plays the audio), then Reading & Writing (60 min).
   The test code is locked: the student types the code + PIN on the home page, the Google Sheet script checks them
   and gives the keys to open the encrypted test (tests/locked/tN.dat). The script also marks the test, so no answers are here. */
(function(){
'use strict';
var CFG=window.KET_CONFIG||{},TRACKS=window.KET_TRACKS||{};
var L_MIN=35,RW_MIN=60,L_MS=L_MIN*60000,RW_MS=RW_MIN*60000;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function escH(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var qs={};location.search.replace(/^\?/,'').split('&').forEach(function(kv){var p=kv.split('=');if(p[0])qs[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||'')});
var CODE=parseInt(qs.code,10),SES=null;
try{SES=JSON.parse(localStorage.getItem('a2key_exs'+CODE)||'null')}catch(e){}
var app=$('#app');
if(!SES||!SES.token){location.replace('index.html#test');return}
/* progress tests (codes 101-402) have only some parts and their own times */
var PT=SES.pt||0,VER=SES.v?String.fromCharCode(64+SES.v):'';
/* the Primer Mock Test (codes 501-502, Prepare 1): its own sections, one writing task (RW200) */
var PRIMER=SES.kind==='primer',PVER=SES.v===2?'Plus':'Standard',WQ=PRIMER?'RW200':'RW31';
if(SES.lmin){L_MIN=SES.lmin;L_MS=L_MIN*60000}
if(SES.rwmin){RW_MIN=SES.rwmin;RW_MS=RW_MIN*60000}
function gl(k){try{return (localStorage.getItem('a2key_'+k)||'').replace(/\s+/g,' ').trim()}catch(e){return ''}}
if(!gl('name')||!gl('class')){location.replace('index.html?next='+encodeURIComponent('exam.html?code='+CODE));return}

/* open the Listening test and the Reading & Writing test */
Promise.all([KETLOCK.open(SES.l,SES.kl),KETLOCK.open(SES.rw,SES.krw)]).then(function(t){init(t[0],t[1])})
  .catch(function(){app.innerHTML='<div class="loading">Sorry, this test could not be opened. <a href="index.html#test">Back</a></div>'});

function init(LT,RT){
var KEY='a2key_ex_'+SES.token+'_';
function store(k,v){try{if(v===null)localStorage.removeItem(KEY+k);else localStorage.setItem(KEY+k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(KEY+k)}catch(e){return null}}
var RWP=SES.rwp||['rw1','rw2','rw3','rw4','rw5','rw6','rw7'],LP=SES.lp||['l1','l2','l3','l4','l5'];
var NAME=gl('name'),CLASS=gl('class'),TNAME=PRIMER?'Primer Mock Test ('+PVER+')':PT?'Progress Test '+PT+' (version '+VER+')':'Test',
  TITLE=PRIMER?'A2 Primer Mock Test – code '+CODE:'A2 Key for Schools – '+(PT?'Progress Test '+PT+' – code ':'Test code ')+CODE,
  RWN=PRIMER?'Part 2':'Reading &amp; Writing',
  BRAND=PRIMER?'A2 Primer &middot; Mock Test &middot; code ':'A2 Key for Schools &middot; '+(PT?'Progress Test '+PT+' &middot; code ':'Test code ');
/* how many questions a part has, counted from the test itself */
function qcount(html){var seen={},n=0;String(html||'').replace(/name="((RW|L)\d+)"/g,function(m,id){if(!seen[id]&&id!=='RW200'){seen[id]=1;n++}});return n}
/* "Parts 2, 3, 4 · 15 questions" for the intro */
function nums(list){return list.map(function(p){return p.replace(/\D/g,'')})}
function pdesc(list,all,qall,T){
  if(PRIMER){var q=0,names=[];list.forEach(function(p){q+=qcount(T.parts[p]);var m=/data-nav="([A-Za-z]+)/.exec(T.parts[p]||'');if(m&&names.indexOf(m[1])<0)names.push(m[1])});
    return (all===5?list.length+' tasks':names.join(', '))+' &middot; '+q+' questions'+(all===7?' + writing':'')}
  if(list.length===all)return 'Parts 1&ndash;'+all+' &middot; '+qall;
  var q=0;list.forEach(function(p){q+=({l1:5,l2:5,l3:5,l4:5,l5:5,rw1:6,rw2:7,rw3:5,rw4:6,rw5:6,rw6:1,rw7:1})[p]});
  return 'Parts '+nums(list).join(', ')+' &middot; '+q+' question'+(q>1?'s':'')}
function navOf(list,T){return list.map(function(p){var m=/data-nav="([^"]+)"/.exec(T.parts[p]||'');return '<a'+(p[0]==='l'?' class="l"':'')+' href="#'+p+'">'+(m?m[1]:p[0]==='l'?'Listening '+p.slice(1):'R&amp;W '+p.slice(2))+'</a>'}).join('')}

/* ---------- page ---------- */
app.innerHTML='<div id="bar"><div class="bar-in"><div class="brand"><a class="home-link" href="index.html">&larr; Home</a><b>'+BRAND+CODE+' &middot; <span id="phName">Test</span></b><small>Student: '+escH(NAME)+' ('+escH(CLASS)+')</small></div>'
 +'<div id="clock" role="timer" aria-live="off">'+L_MIN+':00</div></div>'
 +'<div id="prog"><i></i></div><nav id="navL">'+navOf(LP,LT)+'<a href="#lDone">Finished</a></nav><nav id="navRW">'+navOf(RWP,RT)+'<a href="#rwDone">Submit</a></nav>'
 +'<div id="banner"></div><div id="watch">&#9888;&#65039; <b>Không rời khỏi trang này khi làm bài</b>: không mở tab hay ứng dụng khác, không đóng hoặc tải lại trang, không mở bài thi ở 2 tab. Mọi lần vi phạm đều được ghi lại và gửi cho giáo viên. <span id="wCnt"></span></div></div><main>'
 +'<div class="intro" id="intro"><div class="brandline"><img src="img/logo.png" alt="">BỘ MÔN TIẾNG ANH</div><h1>'+(PRIMER?'A2 Primer':'A2 Key for Schools')+' &ndash; '+TNAME+' <span class="mode">Test code '+CODE+'</span></h1>'
 +'<div class="student">&#128100; <span>Student: <b>'+escH(NAME)+'</b> &middot; Class: <b>'+escH(CLASS)+'</b></span><a href="index.html?change=1">Not you? Change</a></div>'
 +'<div class="exparts"><div class="expart l"><b>1. Listening</b><span>'+pdesc(LP,5,'Questions 1&ndash;25',LT)+' &middot; '+L_MIN+' minutes</span></div><div class="expart"><b>2. '+(PRIMER?'Vocabulary, Grammar, Reading &amp; Writing':'Reading &amp; Writing')+'</b><span>'+pdesc(RWP,7,'Questions 1&ndash;32',RT)+' &middot; '+RW_MIN+' minutes</span></div></div>'
 +'<ul><li><b>Listening comes first.</b> Your teacher plays the audio for the whole class &ndash; listen carefully. There is no audio on your screen.</li>'
 +'<li>The '+L_MIN+'-minute countdown starts when you press <b>Start the test</b>.</li>'
 +'<li>When you finish the Listening, press <b>I&rsquo;ve finished my Listening part</b>. When the '+L_MIN+' minutes are over, '+RWN+' starts by itself. You cannot go back to the Listening.</li>'
 +'<li>'+RWN+' has '+RW_MIN+' minutes. You can press <b>Submit my test</b> before the time is up. When the time is up, your test is submitted by itself.</li>'
 +'<li>At the end your test is sent to your teacher and you see your score.</li>'
 +'<li class="vi">&#9888;&#65039; <b>Lưu ý:</b> Trong khi làm bài, em <b>không được</b> mở tab khác, chuyển sang ứng dụng khác (ví dụ: AI, từ điển, mạng xã hội), đóng hoặc tải lại trang, hay mở bài thi ở 2 tab. Máy tính sẽ <b>đếm số lần và thời gian</b> em rời khỏi trang, cảnh báo em và <b>báo cho giáo viên</b>.</li></ul>'
 +'<div class="ready"><button id="bStartTest">&#9654; Start the test</button><p>Wait until your teacher tells you to start.</p></div></div>'
 +'<div id="lWrap">'+LP.map(function(p){return LT.parts[p]}).join('\n')
 +'<div class="finish" id="lDone"><button id="bLDone">&#10004; I&rsquo;ve finished my Listening part &rarr;</button><p class="hint">Then '+RWN+' starts ('+RW_MIN+' minutes). You cannot come back to the Listening.</p></div></div>'
 +'<div id="rwWrap">'+RWP.map(function(p){return RT.parts[p]}).join('\n')
 +'<div class="finish" id="rwDone"><button id="bSubmit">&#128228; Submit my test</button></div></div>'
 +'<div id="result"></div></main>'
 +'<div id="wModal" role="alertdialog" aria-modal="true"><div class="wbox"><h2 id="wTitle"></h2><div id="wBody"></div><button id="wOk">Tôi hiểu, quay lại làm bài</button></div></div>';
document.title=TITLE;

/* no audio for students: the teacher plays it */
$$('#lWrap .part').forEach(function(sec){var pl=$('.player',sec);if(!pl)return;var tr=TRACKS[SES.l],i=+sec.id.replace(/\D/g,'')-1;
  var d=document.createElement('div');d.className='lnote';
  d.innerHTML='<span class="ico">&#128226;</span><div><b>Listening '+(PRIMER?'Task ':'Part ')+(i+1)+' audio'+(tr&&!PRIMER?' &middot; Track '+(tr.length?tr[i]:tr+i):'')+'</b><span>Listen to the audio your teacher plays. You will hear it twice.</span></div>';
  pl.parentNode.replaceChild(d,pl)});

/* ---------- answers ---------- */
var ids=[];
$$('#app main [name]').forEach(function(e){if(ids.indexOf(e.name)<0&&/^(RW|L)\d+$/.test(e.name))ids.push(e.name)});
function getVal(id){var els=$$('[name="'+id+'"]');if(!els.length)return '';
  if(els[0].type==='radio'){var c=els.filter(function(e){return e.checked})[0];return c?c.value:''}
  return els[0].value.replace(/\s+/g,' ').trim()}
function setVal(id,v){$$('[name="'+id+'"]').forEach(function(e){if(e.type==='radio')e.checked=(e.value===v);else e.value=v})}
function isWriting(id){return PRIMER?id==='RW200':id==='RW31'||id==='RW32'}
function countWords(t){t=t.trim();return t?t.split(/\s+/).length:0}
function updWC(ta){var box=ta.parentNode.querySelector('.wc');if(!box)return;var w=countWords(ta.value);box.querySelector('.cnt').textContent=w;box.className='wc'+(w>=+ta.dataset.min?' ok':'')}
ids.forEach(function(id){var v=load('a_'+id);if(v!==null)setVal(id,v)});
$$('textarea').forEach(updWC);
function onChange(e){var t=e.target;if(!t.name||ids.indexOf(t.name)<0)return;
  if(PHASE!=='listen'&&/^L/.test(t.name)||PHASE!=='rw'&&/^RW/.test(t.name))return;
  store('a_'+t.name,getVal(t.name));if(t.tagName==='TEXTAREA')updWC(t)}
document.addEventListener('input',onChange);document.addEventListener('change',onChange);

/* ---------- phases & timer ---------- */
var PHASE=load('phase')||'ready',tick=null;
var clock=$('#clock'),prog=$('#prog'),bar=$('#prog i'),banner=$('#banner');
function fmt(ms){var s=Math.ceil(Math.max(0,ms)/1000),m=Math.floor(s/60);s=s%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function lock(sel,on){$$(sel+' input,'+sel+' textarea,'+sel+' select').forEach(function(e){e.disabled=on})}
function say(msg){banner.innerHTML=msg;banner.style.display=msg?'block':'none'}
function show(){
  var ph=PHASE;
  $('#intro').style.display=ph==='ready'?'':'none';
  $('#lWrap').style.display=ph==='listen'?'':'none';
  $('#rwWrap').style.display=ph==='rw'?'':'none';
  $('#navL').style.display=ph==='listen'?'':'none';
  $('#navRW').style.display=ph==='rw'?'':'none';
  $('#phName').textContent=ph==='listen'?'Listening':ph==='rw'?(PRIMER?'Part 2':'Reading & Writing'):ph==='done'?'Result':'Test';
  lock('#lWrap',ph!=='listen');lock('#rwWrap',ph!=='rw');
  if(ph==='ready'){clock.textContent=L_MIN+':00';bar.style.width='100%'}
  if(typeof watchShow==='function')watchShow();
}
function paint(rem,total){
  clock.textContent=fmt(rem);bar.style.width=Math.max(0,rem/total*100)+'%';
  var cls=rem<=0?'done':rem<=Math.min(5*60000,total*.1)?'danger':rem<=Math.min(10*60000,total*.2)?'warn':'';
  clock.className=cls;prog.className=(cls==='done'?'danger':cls);
  document.title='['+fmt(rem)+'] '+TITLE;
}
function loop(){
  var now=Date.now();
  if(PHASE==='listen'){var le=+load('lEnd');paint(le-now,L_MS);if(now>=le)toRW(true)}
  else if(PHASE==='rw'){var re=+load('rwEnd');paint(re-now,RW_MS);if(now>=re)submit(true)}
}
function run(){clearInterval(tick);tick=setInterval(loop,250);loop()}
function setPhase(p){PHASE=p;store('phase',p);show();window.scrollTo({top:0,behavior:'instant'})}
function startTest(){
  if(!load('attempt'))store('attempt',String(Date.now()));
  var now=Date.now();store('lStart',String(now));store('lEnd',String(now+L_MS));
  try{localStorage.setItem('a2key_st_exam'+CODE,'progress')}catch(e){}
  setPhase('listen');say('');run();
}
function toRW(auto){
  if(PHASE!=='listen')return;
  if(!auto&&!ask('Have you finished the Listening part?\n\nYou cannot go back to the Listening after this.'))return;
  var now=Date.now(),le=+load('lEnd'),ls=+load('lStart');
  var endL=auto?le:now;
  store('lUsed',String(Math.min(L_MS,endL-ls)));
  store('rwStart',String(endL));store('rwEnd',String(endL+RW_MS));
  setPhase('rw');
  say(auto?'&#9200; Listening time is over. <b>'+RWN+' has started</b> &ndash; you have '+RW_MIN+' minutes.':'');
  if(auto)setTimeout(function(){say('')},12000);
  run();
}
function submit(auto){
  if(PHASE!=='rw')return;
  if(!auto&&!ask('Submit your test now?\n\nYou cannot change your answers after this.'))return;
  var now=Date.now(),re=+load('rwEnd'),rs=+load('rwStart');
  store('rwUsed',String(Math.min(RW_MS,(auto?re:now)-rs)));
  clearInterval(tick);setPhase('done');paint(0,1);clock.className='';clock.textContent='Done';document.title=TITLE;
  say(auto?'&#9200; Time is up. Your test has been submitted.':'');
  results();
}
$('#bStartTest').onclick=startTest;
$('#bLDone').onclick=function(){toRW(false)};
$('#bSubmit').onclick=function(){submit(false)};

/* ---------- watching for leaving the test (other tabs, other apps, closing, a second tab) ---------- */
var DLG=false;function ask(m){DLG=true;try{return confirm(m)}finally{setTimeout(function(){DLG=false},300)}}
var MYID=Math.random().toString(36).slice(2),DUP=false;
function num(k){return +load(k)||0}
function active(){return PHASE==='listen'||PHASE==='rw'}
function phLabel(){return PHASE==='listen'?'Listening':PRIMER?'Part 2':'R&W'}
function hm(ms){var s=Math.round(ms/1000),m=Math.floor(s/60);s=s%60;return m+':'+(s<10?'0':'')+s}
function clockAt(){var end=+load(PHASE==='listen'?'lEnd':'rwEnd');return fmt(end-Date.now())+' left'}
function logIt(t){var l=load('wLog')||'';l=(l?l+'; ':'')+t;if(l.length>1500)l=l.slice(-1500);store('wLog',l)}
function wCount(){var b=$('#wCnt');if(!b)return;var n=num('wLeaves'),c=num('wCloses'),d=num('wDup');
  b.innerHTML=(n||c||d)?'<span class="wc">Đã rời trang: <b>'+n+'</b> lần ('+hm(num('wAway'))+')'+(c?' &middot; Đóng/tải lại: <b>'+c+'</b>':'')+(d?' &middot; Mở 2 tab: <b>'+d+'</b>':'')+'</span>':''}
function warn(title,body,block){
  $('#wTitle').innerHTML=title;$('#wBody').innerHTML=body;$('#wOk').style.display=block?'none':'';
  $('#wModal').style.display='flex';wCount()}
$('#wOk').onclick=function(){$('#wModal').style.display='none'};
function tail(){return '<p>Việc này <b>đã được ghi lại và gửi cho giáo viên</b>. Không sử dụng AI, từ điển hay bất kỳ tài liệu nào khi làm bài.</p>'
  +'<p class="wsum">Đã rời trang: <b>'+num('wLeaves')+' lần</b> (tổng cộng '+hm(num('wAway'))+') &middot; Đóng/tải lại trang: <b>'+num('wCloses')+' lần</b> &middot; Mở bài thi ở 2 tab: <b>'+num('wDup')+' lần</b></p>'}
function away(){if(DUP||DLG||!active()||load('lvAt'))return;store('lvAt',String(Date.now()))}
function back(){if(DUP||document.hidden)return;var t=+load('lvAt');if(!t)return;store('lvAt',null);
  if(!active())return;var d=Date.now()-t;if(d<1000)return;
  store('wLeaves',String(num('wLeaves')+1));store('wAway',String(num('wAway')+d));logIt(phLabel()+' '+clockAt()+': left '+hm(d));
  warn('&#9888;&#65039; Cảnh báo: Em vừa rời khỏi trang bài thi!','<p>Em vừa rời khỏi bài thi trong <b>'+hm(d)+'</b> (mở tab khác, chuyển sang ứng dụng khác hoặc thu nhỏ trình duyệt).</p>'+tail())}
document.addEventListener('visibilitychange',function(){if(document.hidden)away();else back()});
window.addEventListener('blur',away);window.addEventListener('focus',back);
/* only one tab may have the test open */
var other=null;try{other=JSON.parse(load('tab')||'null')}catch(e){}
if((PHASE==='ready'||active())&&other&&other.id!==MYID&&Date.now()-other.t<3000){
  DUP=true;
  if(active()){store('wDup',String(num('wDup')+1));logIt(phLabel()+' '+clockAt()+': opened the test in a second tab')}
  store('dupPing',String(Date.now()));
  setTimeout(function(){lock('#lWrap',true);lock('#rwWrap',true);$('#bStartTest').disabled=true;
    warn('&#9940; Bài thi đang được mở ở một tab khác!','<p>Không được mở bài thi ở 2 tab. <b>Hãy đóng tab này</b> và quay lại tab đang làm bài.</p>'+(active()?tail():''),true)},0);
}else{
  var beat=function(){store('tab',JSON.stringify({id:MYID,t:Date.now()}));if(active()&&!load('lvAt'))store('hb',String(Date.now()))};
  beat();setInterval(beat,1000);
  window.addEventListener('storage',function(e){if(e.key===KEY+'dupPing'&&e.newValue&&active())
    warn('&#9888;&#65039; Cảnh báo: Em vừa mở bài thi ở một tab khác!','<p>Không được mở bài thi ở 2 tab. Hãy đóng tab mới và làm bài ở tab này.</p>'+tail())});
  window.addEventListener('pagehide',function(){var o=null;try{o=JSON.parse(load('tab')||'null')}catch(e){}if(o&&o.id===MYID)store('tab',null);if(active())away()});
  /* the test page was closed or reloaded during the test */
  if(active()){var t0=+load('lvAt')||+load('hb'),gone=t0?Date.now()-t0:0;store('lvAt',null);
    store('wCloses',String(num('wCloses')+1));store('wAway',String(num('wAway')+gone));logIt(phLabel()+' '+clockAt()+': closed/reloaded the page, away '+hm(gone));
    setTimeout(function(){warn('&#9888;&#65039; Cảnh báo: Em vừa đóng hoặc tải lại trang bài thi!','<p>Em đã rời khỏi bài thi trong <b>'+hm(gone)+'</b>. Thời gian làm bài vẫn tiếp tục chạy khi trang bị đóng.</p>'+tail())},0)}
}
(function(){var st=document.createElement('style');st.textContent=
 '#watch{display:none;background:#fff4e5;color:#7a3e00;border-top:1px solid #f0c27a;font-size:13.5px;line-height:1.4;padding:6px 14px;text-align:center}'
 +'#watch .wc{display:inline-block;background:#c0392b;color:#fff;border-radius:10px;padding:1px 8px;margin-left:4px}'
 +'#wModal{display:none;position:fixed;inset:0;background:rgba(20,20,40,.7);z-index:9999;align-items:center;justify-content:center;padding:16px}'
 +'#wModal .wbox{background:#fff;border-radius:16px;max-width:520px;padding:22px 24px;border-top:8px solid #c0392b;box-shadow:0 10px 40px rgba(0,0,0,.4)}'
 +'#wModal h2{color:#c0392b;margin:0 0 10px;font-size:21px}#wModal p{margin:8px 0;font-size:16px;line-height:1.5}'
 +'#wModal .wsum{background:#fdecea;border-radius:8px;padding:8px 10px;font-size:14.5px}'
 +'#wModal button{margin-top:12px;background:#c0392b;color:#fff;border:0;border-radius:10px;padding:11px 18px;font-size:16px;font-weight:700;cursor:pointer;width:100%}'
 +'.intro li.vi{background:#fff4e5;border-radius:8px;padding:6px 8px;list-style:none;margin-left:-18px}'
 +'@media print{#watch,#wModal{display:none!important}}';document.head.appendChild(st)})();
function watchShow(){$('#watch').style.display=active()?'block':'none';wCount()}
window.addEventListener('beforeunload',function(e){if(PHASE==='listen'||PHASE==='rw'){e.preventDefault();e.returnValue=''}});
show();watchShow();
if(PHASE==='listen'||PHASE==='rw')run();
else if(PHASE==='done'){clock.textContent='Done';results()}

/* ---------- result: the Google Sheet script marks the test and sends back the score ---------- */
function results(){
  var lIds=ids.filter(function(id){return /^L/.test(id)}),rwIds=ids.filter(function(id){return /^RW/.test(id)&&!isWriting(id)}),wIds=ids.filter(isWriting);
  var lUsed=fmt(+load('lUsed')||0),rwUsed=fmt(+load('rwUsed')||0);
  var when=new Date(+load('attempt')||Date.now()).toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  var h='<h2>Your test result</h2><div id="scoreBox"></div>'
   +'<div class="rhead"><div><span>Name</span><br><b>'+escH(NAME)+' ('+escH(CLASS)+')</b></div><div><span>Test code</span><br><b>'+CODE+'</b></div>'
   +'<div><span>Listening time</span><br><b>'+lUsed+'</b></div><div><span>'+RWN+' time</span><br><b>'+rwUsed+'</b></div>'
   +'<div><span>Date</span><br><b>'+when+'</b></div></div>'
   +((num('wLeaves')||num('wCloses')||num('wDup'))?'<p class="send err">&#9888;&#65039; Em đã rời khỏi trang bài thi <b>'+num('wLeaves')+' lần</b> (tổng cộng '+hm(num('wAway'))+'), đóng/tải lại trang <b>'+num('wCloses')+' lần</b>, mở bài thi ở 2 tab <b>'+num('wDup')+' lần</b>. Giáo viên sẽ nhìn thấy thông tin này.</p>':'')
   +'<div id="sendBox"></div>'
   +'<div class="rbtns"><button id="bPrint">Print / Save as PDF</button></div>';
  if(wIds.length){
    h+='<h3>Your writing</h3>';
    wIds.forEach(function(id){var v=getVal(id);h+='<p><b>'+(PRIMER?'Writing':'Q'+id.slice(2)+' '+(id==='RW31'?'email':'story'))+'</b> ('+countWords(v)+' words):<br>'+(v?escH(v).replace(/\n/g,'<br>'):'<span class="un">not answered</span>')+'</p>'});
    h+='<p class="hint">'+(PRIMER?'Your writing is marked by your teacher.':'Your writing (Questions 31 and 32) is marked by your teacher.')+' It is not included in the score.</p>';
  }
  var r=$('#result');r.innerHTML=h;r.style.display='block';
  $('#bPrint').onclick=function(){window.print()};
  var box=$('#sendBox'),sb=$('#scoreBox');
  function showScore(j){
    sb.innerHTML='<div class="bandbox score"><div class="pct">'+j.percent+'%</div><div><div class="bname">'+j.score+' out of '+j.max+' correct</div>'
      +'<div class="bsub">Listening '+j.lS+' / '+j.lMax+' &middot; '+(PRIMER?'Vocabulary, Grammar &amp; Reading ':'Reading ')+j.rwS+' / '+j.rwMax+'. Your teacher will mark your Writing and Speaking.</div></div></div>';
    box.innerHTML='<div class="send ok">&#10003; Your test has been sent to your teacher.</div>';
    try{localStorage.setItem('a2key_st_exam'+CODE,'done:'+j.percent+'%')}catch(e){}
  }
  var saved=null;try{saved=JSON.parse(load('res')||'null')}catch(e){}
  if(saved&&saved.ok){showScore(saved);return}
  var data={type:'submit',token:SES.token,timestamp:new Date(+load('attempt')||Date.now()).toISOString(),name:NAME,className:CLASS,
    lUsed:lUsed,rwUsed:rwUsed,leaves:num('wLeaves'),away:hm(num('wAway')),closes:num('wCloses'),dupTabs:num('wDup'),wLog:load('wLog')||'',q31:getVal(WQ),q31words:countWords(getVal(WQ)),q32:PRIMER?'':getVal('RW32'),q32words:PRIMER?0:countWords(getVal('RW32')),answers:{}};
  lIds.concat(rwIds).forEach(function(id){data.answers[id]=getVal(id)});
  function send(){
    box.innerHTML='<div class="send wait">&#8987; Sending your test to your teacher&hellip; Please do not close this page.</div>';
    KETLOCK.call(data,4).then(function(j){
      if(!j||!j.ok){var e=new Error(j&&j.msg||'not saved');e.msg=j&&j.msg;throw e}
      store('res',JSON.stringify(j));showScore(j);
    }).catch(function(err){
      box.innerHTML=err&&err.msg==='session'
        ?'<div class="send err">&#9888; Your test could not be sent because it was started too long ago. Please show this page to your teacher.</div>'
        :'<div class="send err">&#9888; Could not send your test (check your internet). Your answers are saved on this device. <button id="bResend">Try again</button></div>';
      var b=$('#bResend');if(b)b.onclick=send});
  }
  send();
}
}
})();
