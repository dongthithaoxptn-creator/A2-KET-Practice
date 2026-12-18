/* A2 Key Speaking practice: the examiner's questions are read aloud, the student records each answer,
   then listens back and checks their own speaking. Recordings stay on the device (nothing is uploaded). */
(function(){
'use strict';
var DATA=window.KET_SPEAKING||{};
var q={};location.search.replace(/^\?/,'').split('&').forEach(function(kv){var p=kv.split('=');if(p[0])q[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||'')});
var T=+q.t,P=q.p==='1'?[1]:q.p==='2'?[2]:[1,2],D=(window.KET_PRACTICE&&KET_PRACTICE().indexOf(T)>=0)?DATA[T]:null;
var app=document.getElementById('app');
function $(s){return app.querySelector(s)}
function escH(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function gl(k){try{return (localStorage.getItem('a2key_'+k)||'').replace(/\s+/g,' ').trim()}catch(e){return ''}}
function gs(k,v){try{localStorage.setItem('a2key_'+k,v)}catch(e){}}
if(!D){app.innerHTML='<main><div class="intro"><h1>Speaking practice not found</h1><p><a href="index.html#practice">&larr; Back to all tests</a></p></div></main>';return}
var KEY=P.length===2?'speak':'sp'+P[0],CFG=window.KET_CONFIG||{},SEND=!!CFG.sheetUrl;
if(!gl('name')||!gl('class')){location.replace('index.html?next='+encodeURIComponent('speaking.html?t='+T+(P.length===1?'&p='+P[0]:'')));return}

/* ---------- the questions, in exam order ---------- */
var IMG='img/test'+T+'/sp2.png',steps=[];
if(P.indexOf(1)>=0){
  D.p1.intro.forEach(function(x,i){steps.push({part:1,sec:'About you',say:(i===0?'Good morning. ':'')+x[0],text:x[0],back:x[1],lim:20})});
  D.p1.topics.forEach(function(tp){
    tp.qs.forEach(function(x,i){steps.push({part:1,sec:tp.title,say:(i===0?"Now, let's talk about "+tp.title.toLowerCase()+'. ':'')+x[0],text:x[0],pre:i===0?"Now, let's talk about "+tp.title.toLowerCase()+'.':'',back:x[1],lim:20})});
    steps.push({part:1,sec:tp.title,ext:1,say:'Now, '+tp.ext[0].charAt(0).toLowerCase()+tp.ext[0].slice(1),text:tp.ext[0],ideas:tp.ext[1],lim:60,tip:'This is a longer answer. Try to say 3 or more things.'});
  });
}
if(P.indexOf(2)>=0){
  var p2=D.p2;
  steps.push({part:2,sec:'Talk about the pictures',img:1,big:1,say:'Now, in this part of the test you are going to talk together. '+p2.pics+' '+p2.task+" I'll say that again. "+p2.task+' All right? Now, talk together.',pre:p2.pics,text:p2.task,lim:120,tip:'Talk about each picture: say what you like or don’t like, and why. Try to talk for at least 1 minute.'});
  p2.prompts.forEach(function(x){steps.push({part:2,sec:'Talk about the pictures',img:1,say:x,text:x,back:'Why? Why not?',lim:30,tip:'Answer, then say why.'})});
  steps.push({part:2,sec:'Talk about the pictures',img:1,say:'So, '+p2.best.charAt(0).toLowerCase()+p2.best.slice(1),text:p2.best,lim:30,tip:'Say which one, and why.'});
  p2.more.forEach(function(x,i){steps.push({part:2,sec:'More questions',say:(i===0?'Now, ':'')+x,text:x,lim:40,tip:'Answer, then say why.'})});
}
var N=steps.length,cur=-1,recs=new Array(N);

var CHECK={1:['I answered every question in English.','I gave full answers, not just one word (e.g. “I usually go to school by bus.”).','I added a reason or an example (because…, for example…).','In the “please tell me” questions, I said 3 or more things.','I spoke clearly and not too fast.'],
           2:['I talked about all the pictures.','I said what I like and don’t like, and why.','I used words like I think…, because…, but…, too.','I asked my partner’s opinion (What do you think? What about you?).','I kept talking for at least 1 minute.']};
var PHRASES='<div class="phrases"><b>Useful words:</b> I like … because … &middot; I don’t like … because … &middot; I think … is more fun than … &middot; My favourite is … &middot; What about you? &middot; Do you agree? &middot; Me too! / I don’t agree.</div>';

/* ---------- page ---------- */
var label=P.length===2?'Speaking':'Speaking Part '+P[0];
var TN=(window.KET_NAME||function(t){return 'Test '+t})(T);
document.title='A2 Key for Schools – '+TN+' – '+label;
app.innerHTML='<div id="bar"><div class="bar-in"><div class="brand"><a class="home-link" href="index.html#practice">&larr; All tests</a><b>A2 Key for Schools &middot; '+TN+' &middot; '+label+'</b><small>Student: '+escH(gl('name'))+' ('+escH(gl('class'))+')</small></div></div><div id="prog"><i></i></div></div>'
 +'<main id="sp"></main>';
var main=$('#sp'),bar=$('#prog i');

/* ---------- voice ---------- */
var synth=window.speechSynthesis,voice=null;
function pickVoice(){if(!synth)return;var v=synth.getVoices().filter(function(x){return /^en[-_]/i.test(x.lang)});
  voice=v.filter(function(x){return /en[-_]GB/i.test(x.lang)&&/google|daniel|kate|serena|libby|sonia|ryan|female|male/i.test(x.name)})[0]||v.filter(function(x){return /en[-_]GB/i.test(x.lang)})[0]||v[0]||null}
if(synth){pickVoice();synth.onvoiceschanged=pickVoice}
function speak(t,done){if(!synth){done&&done();return}synth.cancel();var u=new SpeechSynthesisUtterance(t);if(voice){u.voice=voice;u.lang=voice.lang}else u.lang='en-GB';u.rate=.88;
  u.onend=u.onerror=function(){done&&done()};synth.speak(u)}
function hush(){if(synth)synth.cancel()}

/* ---------- microphone ---------- */
var stream=null,mime='',canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg'].some(function(m){if(canRec&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m)){mime=m;return true}});
function getMic(cb){if(!canRec)return cb(false);if(stream)return cb(true);
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(function(s){stream=s;cb(true)},function(){cb(false)})}
function ext(){return /mp4/.test(mime)?'m4a':/ogg/.test(mime)?'ogg':'webm'}

/* ---------- intro ---------- */
var hideText=false;
function intro(){
  var parts=P.map(function(p){return p===1?'<li><b>Part 1</b> (3–4 min): the examiner asks you questions about yourself and two topics. Answer each question, and give longer answers to the “please tell me” questions.</li>':'<li><b>Part 2</b> (5–6 min): you look at some pictures and say what you like or don’t like, and why. Then you answer some more questions.</li>'}).join('');
  main.innerHTML='<div class="intro"><h1>A2 Key for Schools &ndash; '+TN+' <span class="mode">'+label+'</span></h1>'
   +'<p>The examiner’s questions are read aloud. Press <b>Record</b> and answer, then listen to yourself at the end.</p>'
   +'<ul>'+parts+'<li>Find a quiet place. Headphones help you hear the questions.</li>'
   +''+(SEND?'<li>At the end, listen to yourself, then press <b>Send to my teacher</b>. Your teacher will hear your recordings.</li>':'<li>Your recordings stay on this device and are <b>not</b> sent to anyone. They disappear when you close the page, so you can download them at the end.</li>')+'</ul>'
   +'<label class="spopt"><input type="checkbox" id="hide"> Harder: hide the question text (listen only)</label>'
   +'<div class="micmsg" id="micmsg"></div>'
   +'<div class="finish"><button id="go">&#127908; Allow microphone &amp; start</button></div>'
   +'<p class="center"><a href="#" id="noMic">Practise without recording</a></p></div>';
  $('#go').onclick=function(){var b=this;b.disabled=true;b.textContent='Waiting for the microphone…';hideText=$('#hide').checked;
    getMic(function(ok){if(ok){speak(' ');show(0)}else{b.disabled=false;b.innerHTML='&#127908; Try again';
      $('#micmsg').innerHTML='&#9888; The microphone is not available. '+(location.protocol==='file:'?'Recording only works on the website (https), not on a file opened from your computer. ':'Please allow the microphone when your browser asks (check the &#128274; icon next to the address). ')+'Or practise without recording: answer aloud and use the timer.'}})};
  $('#noMic').onclick=function(e){e.preventDefault();hideText=$('#hide').checked;canRec=false;speak(' ');show(0)};
}

/* ---------- one question ---------- */
var mr=null,chunks=[],tick=null,left=0;
function fmt(s){return Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60}
function show(i){
  stopRec(true);hush();cur=i;bar.style.width=(i/N*100)+'%';
  if(i>=N)return review();
  var s=steps[i],prev=i>0?steps[i-1]:null,newPart=!prev||prev.part!==s.part;
  var h='<section class="part'+(s.part===2?' listen':'')+'"><div class="ph"><h2>Speaking &middot; Part '+s.part+'</h2><p>'+escH(s.sec)+' &middot; Question '+(i+1)+' of '+N+'</p></div><div class="spbody">';
  if(newPart&&s.part===2&&i>0)h+='<div class="spnote">&#9989; Part 1 finished. Now Part 2.</div>';
  if(s.img)h+='<div class="spimg'+(s.big?'':' sm')+'"><img src="'+IMG+'" alt="Pictures for Speaking Part 2"></div>';
  h+='<div class="exam"><div class="who">&#129489;&#8205;&#127979; Examiner</div><div class="say" id="say">'+(s.pre?'<span class="pre">'+escH(s.pre)+'</span> ':'')+'<b>'+escH(s.text)+'</b></div>'
   +'<div class="exbtns"><button id="again">&#128266; Hear again</button>'+(hideText?'<button id="showT">&#128065; Show text</button>':'')
   +(s.back?'<button id="huh">&#10067; Didn’t understand?</button>':'')+(s.ideas?'<button id="huh">&#128161; Need ideas?</button>':'')+'</div>'
   +'<div class="back" id="back" style="display:none"></div></div>';
  if(s.tip)h+='<p class="sptip">&#128073; '+s.tip+'</p>';
  if(s.big)h+=PHRASES;
  h+='<div class="recbox"><button class="rec" id="rec">'+(canRec?'&#9679; Record my answer':'&#9654; Start the timer')+'</button><div class="rtime" id="rtime">Up to '+fmt(s.lim)+'</div><div id="play"></div></div>'
   +'<div class="spnav">'+(i>0?'<button class="ghost" id="prevQ">&larr; Back</button>':'<span></span>')+'<button id="next">'+(i===N-1?'Finish &rarr;':'Next question &rarr;')+'</button></div></div></section>';
  main.innerHTML=h;window.scrollTo({top:0,behavior:'instant'});
  if(hideText)$('#say').classList.add('hid');
  $('#again').onclick=function(){speak(s.say)};
  if($('#showT'))$('#showT').onclick=function(){$('#say').classList.remove('hid');this.remove()};
  if($('#huh'))$('#huh').onclick=function(){var b=$('#back');b.style.display='';
    if(s.ideas){b.innerHTML='<b>Ideas:</b><ul>'+s.ideas.map(function(x){return '<li>'+escH(x)+'</li>'}).join('')+'</ul>';speak(s.ideas.join(' '))}
    else{b.innerHTML='<b>'+escH(s.back)+'</b>';speak(s.back)}};
  $('#rec').onclick=function(){mr||tick?stopRec():startRec()};
  $('#next').onclick=function(){show(i+1)};
  if($('#prevQ'))$('#prevQ').onclick=function(){show(i-1)};
  if(recs[i])showPlay(i);
  speak(s.say);
}
function startRec(){
  hush();var s=steps[cur],b=$('#rec');left=s.lim;
  if(canRec&&stream){chunks=[];try{mr=new MediaRecorder(stream,mime?{mimeType:mime}:{})}catch(e){mr=new MediaRecorder(stream)}
    var at=cur,rec=mr,ch=chunks;rec.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
    rec.onstop=function(){if(mr===rec)mr=null;if(!ch.length)return;var blob=new Blob(ch,{type:rec.mimeType||mime||'audio/webm'});if(recs[at])URL.revokeObjectURL(recs[at].url);recs[at]={url:URL.createObjectURL(blob),blob:blob};if(cur===at)showPlay(at);else if(cur>=N)review()};
    mr.start();}
  b.classList.add('on');b.innerHTML='&#9632; Stop';$('#play').innerHTML='';
  var rt=$('#rtime');rt.textContent=(canRec?'● Recording … ':'Speak now … ')+fmt(left);
  tick=setInterval(function(){left--;rt.textContent=(canRec?'● Recording … ':'Speak now … ')+fmt(left);if(left<=0)stopRec()},1000);
}
function stopRec(silent){
  if(tick){clearInterval(tick);tick=null}
  if(mr&&mr.state!=='inactive'){mr.stop();if(silent)mr=null}
  if(silent)return;
  var b=$('#rec');if(b){b.classList.remove('on');b.innerHTML=canRec?'&#8635; Record again':'&#9654; Start the timer again'}
  var rt=$('#rtime');if(rt)rt.textContent=canRec?'Saved. Listen to your answer:':'Time used: '+fmt(steps[cur].lim-left);
}
function showPlay(i){var p=$('#play');if(!p)return;p.innerHTML='<audio controls src="'+recs[i].url+'"></audio>';var b=$('#rec');if(b&&!mr)b.innerHTML='&#8635; Record again';var rt=$('#rtime');if(rt&&!mr)rt.textContent='Your answer:'}

/* ---------- review ---------- */
function review(){
  bar.style.width='100%';
  var h='<div class="intro"><h1>&#127881; Well done!</h1><p>Listen to your answers. Then tick what you did well. Is there anything you would say differently next time?</p></div>';
  P.forEach(function(p){
    h+='<section class="part'+(p===2?' listen':'')+'"><div class="ph"><h2>Speaking Part '+p+' &ndash; your answers</h2></div><div class="spbody">';
    if(p===2)h+='<div class="spimg sm"><img src="'+IMG+'" alt="Pictures for Speaking Part 2"></div>';
    steps.forEach(function(s,i){if(s.part!==p)return;
      h+='<div class="rv"><div class="rq"><span class="n">'+(i+1)+'</span> '+escH(s.text)+'</div>'
       +(recs[i]?'<div class="ra"><audio controls preload="none" src="'+recs[i].url+'"></audio><a download="Test'+T+'-Speaking-Q'+(i+1)+'.'+ext()+'" href="'+recs[i].url+'">&#11015; Download</a></div>':'<div class="ra none">'+(canRec?'not recorded':'answered aloud')+'</div>')+'</div>'});
    h+='<h3 class="ckh">Check your speaking</h3><div class="ck">'+CHECK[p].map(function(c){return '<label><input type="checkbox"> '+escH(c)+'</label>'}).join('')+'</div></div></section>';
  });
  var nRec=recs.filter(Boolean).length;
  if(SEND&&nRec)h+='<div class="sendbox"><p>When you have ticked your self-check, send your recordings to your teacher.</p><button id="bSend">&#128228; Send to my teacher</button><div class="send" id="sendMsg" style="display:none"></div></div>';
  h+='<div class="finish rbtns"><button id="redo">&#8635; Practise again</button> <a class="btnlink" href="index.html#practice">&larr; Back to all tests</a></div>';
  main.innerHTML=h;window.scrollTo({top:0,behavior:'instant'});
  gs('st_t'+T+'_'+KEY,'done:practised');
  $('#redo').onclick=function(){if(SEND&&nRec&&!sent&&!confirm('You have not sent your recordings to your teacher. Start again anyway?'))return;recs.forEach(function(r){if(r)URL.revokeObjectURL(r.url)});recs=new Array(N);sent=false;show(0)};
  if($('#bSend'))$('#bSend').onclick=send;
  if(sent)sendMsg('ok','&#10003; Your recordings have been sent to your teacher.');
}
/* ---------- send recordings to the teacher's Google Drive ---------- */
var sent=false,sending=false;
function sendMsg(cls,html){var m=$('#sendMsg');if(!m)return;m.style.display='';m.className='send '+cls;m.innerHTML=html;var b=$('#bSend');if(b)b.style.display=cls==='ok'?'none':''}
function b64(blob){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1]||'')};r.onerror=no;r.readAsDataURL(blob)})}
function send(){
  if(sending||sent)return;sending=true;var b=$('#bSend');b.disabled=true;
  sendMsg('wait','&#9203; Sending your recordings&hellip; please wait and keep this page open.');
  var ticks=[];P.forEach(function(p){var box=main.querySelectorAll('.ck')[P.indexOf(p)],done=[];
    if(box)box.querySelectorAll('input').forEach(function(c,k){if(c.checked)done.push(CHECK[p][k])});
    ticks.push('Part '+p+' ('+done.length+'/'+CHECK[p].length+'): '+(done.length?done.join(' | '):'nothing ticked'))});
  var list=[];recs.forEach(function(r,i){if(r&&r.blob)list.push({i:i,blob:r.blob})});
  Promise.all(list.map(function(x){return b64(x.blob)})).then(function(data){
    var payload={type:'speaking',timestamp:new Date().toISOString(),name:gl('name'),className:gl('class'),test:TN,section:label,
      total:N,selfCheck:ticks.join('\n'),
      recordings:list.map(function(x,k){return {q:x.i+1,part:steps[x.i].part,text:steps[x.i].text,mime:x.blob.type||mime,data:data[k]}})};
    return fetch(CFG.sheetUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
  }).then(function(res){return res.json()}).then(function(r){
    sending=false;b.disabled=false;
    if(r&&r.ok){sent=true;sendMsg('ok','&#10003; Your recordings have been sent to your teacher.')}
    else throw new Error(r&&r.error||'not saved');
  }).catch(function(){sending=false;b.disabled=false;b.innerHTML='&#8635; Try again';
    sendMsg('err','&#9888; Sending did not work. Check your internet and press <b>Try again</b>. If it still does not work, download your recordings and send them to your teacher.')});
}
window.addEventListener('beforeunload',function(e){if(recs.some(Boolean)&&(cur<N||(SEND&&!sent))){e.preventDefault();e.returnValue=''}});
intro();
})();
