/* A2 Key for Schools – TEST (exam) mode.
   exam.html?code=N  — Listening first (30 min, the teacher plays the audio), then Reading & Writing (60 min).
   Each test code takes Reading & Writing from one practice test and Listening from another (see tests/exams.js). */
(function(){
'use strict';
var CFG=window.KET_CONFIG||{},EXAMS=window.KET_EXAMS||{},TRACKS=window.KET_TRACKS||{};
var L_MIN=30,RW_MIN=60,L_MS=L_MIN*60000,RW_MS=RW_MIN*60000;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function escH(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var qs={};location.search.replace(/^\?/,'').split('&').forEach(function(kv){var p=kv.split('=');if(p[0])qs[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||'')});
var CODE=parseInt(qs.code,10),EX=EXAMS[CODE];
var app=$('#app');
if(!EX){app.innerHTML='<main><div class="intro"><h1>Test code not found</h1><p>Please check the test code your teacher gave you.</p><p><a href="index.html">&larr; Back</a></p></div></main>';return}
function gl(k){try{return (localStorage.getItem('a2key_'+k)||'').replace(/\s+/g,' ').trim()}catch(e){return ''}}
if(!gl('name')||!gl('class')){location.replace('index.html?next='+encodeURIComponent('exam.html?code='+CODE));return}

/* load the Listening test, then the Reading & Writing test */
function loadTest(n,cb){window.KET_TEST=null;var s=document.createElement('script');s.src='tests/test'+n+'.js';
  s.onload=function(){cb(window.KET_TEST)};s.onerror=function(){cb(null)};document.head.appendChild(s)}
loadTest(EX.l,function(LT){loadTest(EX.rw,function(RT){
  if(!LT||!RT){app.innerHTML='<div class="loading">Sorry, this test could not be loaded. <a href="index.html">Back</a></div>';return}
  init(LT,RT);
})});

function init(LT,RT){
var KEY='a2key_exam'+CODE+'_';
function store(k,v){try{if(v===null)localStorage.removeItem(KEY+k);else localStorage.setItem(KEY+k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(KEY+k)}catch(e){return null}}
var RWP=['rw1','rw2','rw3','rw4','rw5','rw6','rw7'],LP=['l1','l2','l3','l4','l5'];
var ANSWERS={};
Object.keys(RT.answers).forEach(function(k){if(/^RW/.test(k))ANSWERS[k]=RT.answers[k]});
Object.keys(LT.answers).forEach(function(k){if(/^L\d/.test(k))ANSWERS[k]=LT.answers[k]});
var NAME=gl('name'),CLASS=gl('class'),TITLE='A2 Key for Schools – Test code '+CODE;
function navOf(list){return list.map(function(p){return '<a'+(p[0]==='l'?' class="l"':'')+' href="#'+p+'">'+(p[0]==='l'?'Listening '+p.slice(1):'R&amp;W '+p.slice(2))+'</a>'}).join('')}

/* ---------- page ---------- */
app.innerHTML='<div id="bar"><div class="bar-in"><div class="brand"><a class="home-link" href="index.html">&larr; Home</a><b>A2 Key for Schools &middot; Test code '+CODE+' &middot; <span id="phName">Test</span></b><small>Student: '+escH(NAME)+' ('+escH(CLASS)+')</small></div>'
 +'<div id="clock" role="timer" aria-live="off">'+L_MIN+':00</div></div>'
 +'<div id="prog"><i></i></div><nav id="navL">'+navOf(LP)+'<a href="#lDone">Finished</a></nav><nav id="navRW">'+navOf(RWP)+'<a href="#rwDone">Submit</a></nav>'
 +'<div id="banner"></div></div><main>'
 +'<div class="intro" id="intro"><h1>A2 Key for Schools &ndash; Test <span class="mode">Test code '+CODE+'</span></h1>'
 +'<div class="student">&#128100; <span>Student: <b>'+escH(NAME)+'</b> &middot; Class: <b>'+escH(CLASS)+'</b></span><a href="index.html?change=1">Not you? Change</a></div>'
 +'<div class="exparts"><div class="expart l"><b>1. Listening</b><span>Parts 1&ndash;5 &middot; Questions 1&ndash;25 &middot; 30 minutes</span></div><div class="expart"><b>2. Reading &amp; Writing</b><span>Parts 1&ndash;7 &middot; Questions 1&ndash;32 &middot; 60 minutes</span></div></div>'
 +'<ul><li><b>Listening comes first.</b> Your teacher plays the audio for the whole class &ndash; listen carefully. There is no audio on your screen.</li>'
 +'<li>The 30-minute countdown starts when you press <b>Start the test</b>.</li>'
 +'<li>When you finish the Listening, press <b>I&rsquo;ve finished my Listening part</b>. When the 30 minutes are over, Reading &amp; Writing starts by itself. You cannot go back to the Listening.</li>'
 +'<li>Reading &amp; Writing has 60 minutes. You can press <b>Submit my test</b> before the time is up. When the time is up, your test is submitted by itself.</li>'
 +'<li>At the end you see your score and the correct answers.'+(CFG.sheetUrl?' Your result is sent to your teacher.':'')+'</li></ul>'
 +'<div class="ready"><button id="bStartTest">&#9654; Start the test</button><p>Wait until your teacher tells you to start.</p></div></div>'
 +'<div id="lWrap">'+LP.map(function(p){return LT.parts[p]}).join('\n')
 +'<div class="finish" id="lDone"><button id="bLDone">&#10004; I&rsquo;ve finished my Listening part &rarr;</button><p class="hint">Then Reading &amp; Writing starts (60 minutes). You cannot come back to the Listening.</p></div></div>'
 +'<div id="rwWrap">'+RWP.map(function(p){return RT.parts[p]}).join('\n')
 +'<div class="finish" id="rwDone"><button id="bSubmit">&#128228; Submit my test</button></div></div>'
 +'<div id="result"></div></main>';
document.title=TITLE;

/* no audio for students: the teacher plays it */
$$('#lWrap .part').forEach(function(sec,i){var pl=$('.player',sec);if(!pl)return;var tr=TRACKS[EX.l];
  var d=document.createElement('div');d.className='lnote';
  d.innerHTML='<span class="ico">&#128226;</span><div><b>Listening Part '+(i+1)+' audio'+(tr?' &middot; Track '+(tr+i):'')+'</b><span>Listen to the audio your teacher plays. You will hear it twice.</span></div>';
  pl.parentNode.replaceChild(d,pl)});

/* ---------- answers ---------- */
var ids=[];
$$('#app main [name]').forEach(function(e){if(ids.indexOf(e.name)<0&&/^(RW|L)\d+$/.test(e.name))ids.push(e.name)});
function getVal(id){var els=$$('[name="'+id+'"]');if(!els.length)return '';
  if(els[0].type==='radio'){var c=els.filter(function(e){return e.checked})[0];return c?c.value:''}
  return els[0].value.replace(/\s+/g,' ').trim()}
function setVal(id,v){$$('[name="'+id+'"]').forEach(function(e){if(e.type==='radio')e.checked=(e.value===v);else e.value=v})}
function norm(t){return String(t).toLowerCase().replace(/[‘’`]/g,"'").replace(/[£\s]/g,'').replace(/\.$/,'')}
function isWriting(id){return id==='RW31'||id==='RW32'}
function isRight(id){var k=ANSWERS[id];if(k===undefined)return false;var v=norm(getVal(id));return v!==''&&k.split('|').some(function(x){return norm(x)===v})}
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
  $('#phName').textContent=ph==='listen'?'Listening':ph==='rw'?'Reading & Writing':ph==='done'?'Result':'Test';
  lock('#lWrap',ph!=='listen');lock('#rwWrap',ph!=='rw');
  if(ph==='ready'){clock.textContent=L_MIN+':00';bar.style.width='100%'}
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
  if(!auto&&!confirm('Have you finished the Listening part?\n\nYou cannot go back to the Listening after this.'))return;
  var now=Date.now(),le=+load('lEnd'),ls=+load('lStart');
  var endL=auto?le:now;
  store('lUsed',String(Math.min(L_MS,endL-ls)));
  store('rwStart',String(endL));store('rwEnd',String(endL+RW_MS));
  setPhase('rw');
  say(auto?'&#9200; Listening time is over. <b>Reading &amp; Writing has started</b> &ndash; you have 60 minutes.':'');
  if(auto)setTimeout(function(){say('')},12000);
  run();
}
function submit(auto){
  if(PHASE!=='rw')return;
  if(!auto&&!confirm('Submit your test now?\n\nYou cannot change your answers after this.'))return;
  var now=Date.now(),re=+load('rwEnd'),rs=+load('rwStart');
  store('rwUsed',String(Math.min(RW_MS,(auto?re:now)-rs)));
  clearInterval(tick);setPhase('done');paint(0,1);clock.className='';clock.textContent='Done';document.title=TITLE;
  say(auto?'&#9200; Time is up. Your test has been submitted.':'');
  results();
}
$('#bStartTest').onclick=startTest;
$('#bLDone').onclick=function(){toRW(false)};
$('#bSubmit').onclick=function(){submit(false)};
window.addEventListener('beforeunload',function(e){if(PHASE==='listen'||PHASE==='rw'){e.preventDefault();e.returnValue=''}});
show();
if(PHASE==='listen'||PHASE==='rw')run();
else if(PHASE==='done'){clock.textContent='Done';results()}

/* ---------- result ---------- */
function band(p){return p>=85?['Pass with Merit','merit']:p>=70?['Pass','pass']:p>=65?['Narrow fail','narrow']:['Fail','fail']}
function lbl(id){return id.replace('RW','R&W ').replace(/^L(\d)/,'Listening $1')}
function table(title,list){
  var h='<h3>'+title+'</h3><table><tr><th>Q</th><th>Your answer</th><th>Correct answer</th></tr>';
  list.forEach(function(id){var n=id.replace(/^\D+/,''),v=getVal(id),k=ANSWERS[id]||'';
    h+='<tr class="'+(isRight(id)?'good':'bad')+'"><td>'+n+'</td><td>'+(v?escH(v):'<span class="un">not answered</span>')+(isRight(id)?' &#10003;':' &#10007;')+'</td><td>'+escH(k.split('|')[0])+'</td></tr>'});
  return h+'</table>';
}
function results(){
  var lIds=ids.filter(function(id){return /^L/.test(id)}),rwIds=ids.filter(function(id){return /^RW/.test(id)&&!isWriting(id)}),wIds=ids.filter(isWriting);
  var lS=lIds.filter(isRight).length,rwS=rwIds.filter(isRight).length,score=lS+rwS,max=lIds.length+rwIds.length;
  var pct=max?Math.round(score/max*100):0,b=band(pct);
  var lUsed=fmt(+load('lUsed')||0),rwUsed=fmt(+load('rwUsed')||0);
  var when=new Date(+load('attempt')||Date.now()).toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  var h='<h2>Your test result</h2>'
   +'<div class="bandbox '+b[1]+'"><div class="pct">'+pct+'%</div><div><div class="bname">'+b[0]+'</div><div class="bsub">'+score+' out of '+max+' correct</div></div></div>'
   +'<div class="rhead"><div><span>Name</span><br><b>'+escH(NAME)+' ('+escH(CLASS)+')</b></div><div><span>Test code</span><br><b>'+CODE+'</b></div>'
   +'<div><span>Listening</span><br><b>'+lS+' / '+lIds.length+'</b></div><div><span>Reading &amp; Writing</span><br><b>'+rwS+' / '+rwIds.length+'</b></div>'
   +'<div><span>Date</span><br><b>'+when+'</b></div></div>'
   +'<p class="bands">Fail: below 65% &middot; Narrow fail: 65&ndash;69% &middot; Pass: 70&ndash;84% &middot; Pass with Merit: 85&ndash;100%</p>'
   +'<div id="sendBox"></div>'
   +'<div class="rbtns"><button id="bPrint">Print / Save as PDF</button></div>'
   +'<div class="rcols"><div>'+table('Listening 1&ndash;25',lIds)+'</div><div>'+table('Reading &amp; Writing 1&ndash;30',rwIds)+'</div></div>';
  if(wIds.length){
    h+='<h3>Writing</h3>';
    wIds.forEach(function(id){var v=getVal(id);h+='<p><b>Q'+id.slice(2)+' '+(id==='RW31'?'email':'story')+'</b> ('+countWords(v)+' words):<br>'+(v?escH(v).replace(/\n/g,'<br>'):'<span class="un">not answered</span>')+'</p>'});
    h+='<p class="hint">Your writing (Questions 31 and 32) is marked by your teacher. It is not included in the score above.</p>';
  }
  var r=$('#result');r.innerHTML=h;r.style.display='block';
  try{localStorage.setItem('a2key_st_exam'+CODE,'done:'+pct+'% '+b[0])}catch(e){}
  $('#bPrint').onclick=function(){window.print()};
  var box=$('#sendBox');
  if(!CFG.sheetUrl){box.innerHTML='<div class="shot">&#128248; Please take a screenshot of this result and send it to your teacher.</div>';return}
  var data={type:'exam',timestamp:new Date(+load('attempt')||Date.now()).toISOString(),name:NAME,className:CLASS,code:CODE,
    rwFrom:'Practice test '+EX.rw,lFrom:'Practice test '+EX.l,score:score,max:max,percent:pct,band:b[0],
    listeningScore:lS+'/'+lIds.length,rwScore:rwS+'/'+rwIds.length,lUsed:lUsed,rwUsed:rwUsed,
    wrong:lIds.concat(rwIds).filter(function(id){return !isRight(id)}).map(lbl).join(', '),
    q31:getVal('RW31'),q31words:countWords(getVal('RW31')),q32:getVal('RW32'),q32words:countWords(getVal('RW32')),answers:{}};
  lIds.concat(rwIds).forEach(function(id){data.answers[id]=(getVal(id)||'-')+(isRight(id)?' ✓':' ✗')});
  var attempt=load('attempt')||'x';
  function send(){
    box.innerHTML='<div class="send wait">&#8987; Sending your result to your teacher&hellip;</div>';
    fetch(CFG.sheetUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)})
      .then(function(res){return res.json()}).then(function(j){if(!j||!j.ok)throw new Error('not saved');
        store('sent',attempt);box.innerHTML='<div class="send ok">&#10003; Your result has been sent to your teacher.</div>'})
      .catch(function(){box.innerHTML='<div class="send err">&#9888; Could not send your result (check your internet). <button id="bResend">Try again</button></div>';$('#bResend').onclick=send});
  }
  if(load('sent')===attempt)box.innerHTML='<div class="send ok">&#10003; Your result has been sent to your teacher.</div>';
  else send();
}
}
})();
