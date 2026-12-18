/* Teacher: the whole test for one test code (preview.html?code=N).
   Shows Listening Parts 1-5 (with the audio) and Reading & Writing Parts 1-7 exactly as students see them,
   with the correct answers marked. No timer, nothing is saved or sent to the sheet. */
(function(){
'use strict';
var EXAMS=window.KET_EXAMS||{},TN=window.KET_TNAME||function(t){return 'Test '+t};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function escH(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var m=/[?&]code=(\d+)/.exec(location.search),CODE=m?+m[1]:0,EX=EXAMS[CODE],app=$('#app');
if(!EX){app.innerHTML='<main><div class="intro"><h1>Test code not found</h1><p><a href="teacher.html">&larr; Teacher page</a></p></div></main>';return}

function loadTest(n,cb){window.KET_TEST=null;var s=document.createElement('script');s.src='tests/test'+n+'.js';
  s.onload=function(){cb(window.KET_TEST)};s.onerror=function(){cb(null)};document.head.appendChild(s)}
loadTest(EX.l,function(LT){loadTest(EX.rw,function(RT){
  if(!LT||!RT){app.innerHTML='<div class="loading">Sorry, this test could not be loaded. <a href="teacher.html">Back</a></div>';return}
  init(LT,RT);
})});

function init(LT,RT){
var RWP=['rw1','rw2','rw3','rw4','rw5','rw6','rw7'],LP=['l1','l2','l3','l4','l5'],ANS={};
Object.keys(LT.answers).forEach(function(k){if(/^L\d/.test(k))ANS[k]=LT.answers[k]});
Object.keys(RT.answers).forEach(function(k){if(/^RW/.test(k))ANS[k]=RT.answers[k]});
var SAMPLES=RT.samples||{};
document.title='Test code '+CODE+' – whole test (teacher)';
app.innerHTML='<main class="pv" id="pv">'
 +'<div class="pv-top"><p><a href="teacher.html?code='+CODE+'">&larr; Teacher page</a></p>'
 +'<h1>Test code '+CODE+' &middot; whole test</h1>'
 +'<p>Listening: <b>'+escH(TN(EX.l))+'</b> &middot; Reading &amp; Writing: <b>'+escH(TN(EX.rw))+'</b> &middot; Speaking: <b>'+escH(TN(EX.sp))+'</b> (on the teacher page)</p>'
 +'<p>This is what your students see, with the correct answers marked in green. Nothing here is timed or sent to the sheet.</p>'
 +'<label class="tg"><input type="checkbox" id="showAns" checked> Show the answers</label> &nbsp; <a href="#" id="bPrint">&#128424; Print / Save as PDF</a></div>'
 +'<h2 class="pvh l">&#127911; Listening &middot; Parts 1&ndash;5 &middot; 30 minutes</h2>'
 +LP.map(function(p){return LT.parts[p]}).join('\n')
 +'<h2 class="pvh">&#128214; Reading &amp; Writing &middot; Parts 1&ndash;7 &middot; 60 minutes</h2>'
 +RWP.map(function(p){return RT.parts[p]}).join('\n')
 +'</main>';

/* plain audio players the teacher can replay */
$$('#pv .ap').forEach(function(box){var a=$('audio',box);var n=document.createElement('audio');
  n.controls=true;n.preload='none';n.src=a.getAttribute('src');box.parentNode.replaceChild(n,box)});
$$('#pv .player small').forEach(function(s){s.textContent='The recording repeats itself, so students hear everything twice.'});

/* writing: show the sample answer instead of an empty box */
$$('#pv textarea').forEach(function(ta){var id=ta.name,w=document.createElement('div');w.className='sample-wrap';
  w.innerHTML='<span class="akey">Sample answer</span><div class="sample">'+escH(SAMPLES[id]||'')+'</div>';
  var box=ta.parentNode;box.parentNode.insertBefore(w,box.nextSibling);box.style.display='none'});
$$('#pv .wc').forEach(function(e){e.style.display='none'});

/* answer fields: read-only */
$$('#pv input, #pv select').forEach(function(e){if(e.id!=='showAns'){e.disabled=true}});
$$('#pv .gapin').forEach(function(e){var k=ANS[e.name];if(!k)return;var alts=k.split('|');
  if(alts.length>1){var s=document.createElement('span');s.className='akey';s.textContent='Also accepted: '+alts.slice(1).join(' / ');
    e.parentNode.insertBefore(s,e.nextSibling)}});

function apply(on){
  $('#pv').classList.toggle('noans',!on);
  Object.keys(ANS).forEach(function(id){var k=ANS[id].split('|')[0];
    $$('[name="'+id+'"]').forEach(function(e){
      if(e.type==='radio'){var ok=on&&e.value===k;e.checked=ok;var lb=e.closest('label');if(lb)lb.classList.toggle('ok-opt',ok)}
      else if(e.tagName==='SELECT'||e.type==='text'){e.value=on?(e.tagName==='SELECT'?k:k):'';e.classList.toggle('ok-in',on)}
    })});
}
apply(true);
$('#showAns').onchange=function(){apply(this.checked)};
$('#bPrint').onclick=function(e){e.preventDefault();window.print()};
}
})();
