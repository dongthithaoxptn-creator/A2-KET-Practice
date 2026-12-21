/* Teacher: the whole test for one test code (preview.html?code=N).
   Shows Listening Parts 1-5 (with the audio) and Reading & Writing Parts 1-7 exactly as students see them,
   with the correct answers marked. No timer, nothing is saved or sent to the sheet.
   Only for teachers: the answers and the keys to the encrypted test come from the Google Sheet script (teacher password). */
(function(){
'use strict';
var TN=function(t){return 'Test '+t};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function escH(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var m=/[?&]code=(\d+)/.exec(location.search),CODE=m?+m[1]:0,EX=null,app=$('#app');
function stop(msg){app.innerHTML='<main><div class="intro"><h1>'+msg+'</h1><p><a href="teacher.html">&larr; Teacher page</a></p></div></main>'}
var PW='';try{PW=localStorage.getItem('a2key_tpw')||''}catch(e){}
if(!PW){stop('Please log in on the teacher page first.');return}
KETLOCK.call({type:'teacher',action:'whole',code:CODE,pw:PW}).then(function(r){
  if(!r||!r.ok){stop(r&&r.msg==='code'?'Test code not found':r&&r.msg==='pw'?'Please log in on the teacher page again.':'Something went wrong. Please try again.');return}
  EX={l:r.l,rw:r.rw,sp:r.sp,pt:r.pt,v:r.v,lp:r.lp,rwp:r.rwp,lmin:r.lmin||35,rwmin:r.rwmin||60,kind:r.kind||''};TN=function(t){return (r.names||{})[t]||'Test '+t};
  return Promise.all([KETLOCK.open(r.l,r.kl),KETLOCK.open(r.rw,r.krw)]).then(function(t){
    var ANS={};
    Object.keys(r.ansL).forEach(function(k){if(/^L\d/.test(k))ANS[k]=r.ansL[k]});
    Object.keys(r.ansRW).forEach(function(k){if(/^RW/.test(k))ANS[k]=r.ansRW[k]});
    init(t[0],t[1],ANS,r.samples||{});
  });
}).catch(function(){stop('Could not open the test. Check your internet and try again.')});

function init(LT,RT,ANS,SAMPLES){
var RWP=EX.rwp||['rw1','rw2','rw3','rw4','rw5','rw6','rw7'],LP=EX.lp||['l1','l2','l3','l4','l5'];
function pl(list,all){return list.length===all?'1&ndash;'+all:list.map(function(p){return p.replace(/\D/g,'')}).join(', ')}
document.title=(EX.kind?'Primer Mock Test – code ':'Test code ')+CODE+' – whole test (teacher)';
app.innerHTML='<main class="pv" id="pv">'
 +'<div class="pv-top"><p><a href="teacher.html?code='+CODE+'">&larr; Teacher page</a></p>'
 +'<h1>'+(EX.kind?'Primer Mock Test ('+(EX.v===2?'Plus':'Standard')+') &middot; code '+CODE:EX.pt?'Progress Test '+EX.pt+' (version '+String.fromCharCode(64+EX.v)+') &middot; code '+CODE:'Final test &middot; code '+CODE)+' &middot; whole test</h1>'
 +(EX.kind?'<p>From <b>'+escH(TN(EX.rw))+'</b> &middot; Speaking: short task on the teacher page</p>':'<p>Listening: <b>'+escH(TN(EX.l))+'</b> &middot; Reading &amp; Writing: <b>'+escH(TN(EX.rw))+'</b> &middot; Speaking: <b>'+escH(TN(EX.sp))+'</b> (on the teacher page)</p>')
 +'<p>This is what your students see, with the correct answers marked in green. Nothing here is timed or sent to the sheet.</p>'
 +'<label class="tg"><input type="checkbox" id="showAns" checked> Show the answers</label> &nbsp; <a href="#" id="bPrint">&#128424; Print / Save as PDF</a></div>'
 +'<h2 class="pvh l">&#127911; Listening &middot; '+(EX.kind?'Tasks 1&ndash;'+LP.length:'Parts '+pl(LP,5))+' &middot; '+EX.lmin+' minutes</h2>'
 +LP.map(function(p){return LT.parts[p]}).join('\n')
 +'<h2 class="pvh">&#128214; '+(EX.kind?'Part 2 &middot; Vocabulary, Grammar, Reading &amp; Writing':'Reading &amp; Writing &middot; Parts '+pl(RWP,7))+' &middot; '+EX.rwmin+' minutes</h2>'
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
  if(alts.length>1){var s=document.createElement('span');s.className='akey';s.textContent='Also accepted: '+alts.slice(1,5).join(' / ')+(alts.length>5?' …':'');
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
