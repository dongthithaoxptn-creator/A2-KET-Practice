/* A2 Key Trainer – Training pages (Tests 1 and 2): exercises with instant checking, then a link to the Exam Practice part.
   Data: tests/training{T}.js sets window.KET_TRAINING[T] = {parts:{rw1:{...}, ...}}
   Item text tokens:  {answer|other answer}  text box (checked)      {?} text box (not checked)
                      [wrong|*right]          choose one (* = right)  <<X>> drop-down from the exercise's opts (X = right) */
(function(){
'use strict';
var qs={};location.search.replace(/^\?/,'').split('&').forEach(function(kv){var p=kv.split('=');if(p[0])qs[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||'')});
var T=parseInt(qs.t,10)||1,P=qs.p||'rw1';
/* Trainer tests are now used for the Test codes, so the training pages are switched off */
if((window.KET_CONFIG&&KET_CONFIG.training||[]).indexOf(T)<0){location.replace('index.html');return}
var ORDER=['rw1','rw2','rw3','rw4','rw5','rw6','rw7','l1','l2','l3','l4','l5','s1','s2'];
var NAMES={rw1:'Reading and Writing Part 1',rw2:'Reading and Writing Part 2',rw3:'Reading and Writing Part 3',rw4:'Reading and Writing Part 4',
  rw5:'Reading and Writing Part 5',rw6:'Reading and Writing Part 6',rw7:'Reading and Writing Part 7',l1:'Listening Part 1',l2:'Listening Part 2',
  l3:'Listening Part 3',l4:'Listening Part 4',l5:'Listening Part 5',s1:'Speaking Part 1',s2:'Speaking Part 2'};
function gl(k){try{return localStorage.getItem('a2key_'+k)||''}catch(e){return ''}}
if(!gl('name').trim()||!gl('class').trim()){location.replace('index.html?next='+encodeURIComponent('training.html?t='+T+'&p='+P));return}
var KEY='a2key_tr'+T+'_'+P,saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(s,el){return (el||document).querySelector(s)}function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))}
function norm(s){return String(s||'').toLowerCase().replace(/[‘’`]/g,"'").replace(/[“”]/g,'"').replace(/[.!?,;:]+$/,'').replace(/\s+/g,' ').trim()}
function track(n){return 'audio/tracks/track'+(n<10?'0':'')+n+'.m4a'}

var s=document.createElement('script');s.src='tests/training'+T+'.js';
s.onload=function(){var d=(window.KET_TRAINING||{})[T];if(!d||!d.parts[P]){fail();return}render(d.parts[P])};
s.onerror=fail;document.head.appendChild(s);
function fail(){document.getElementById('app').innerHTML='<main><div class="intro"><h1>Sorry</h1><p>This training is not available yet.</p><p><a href="index.html">&larr; Back to the tests</a></p></div></main>'}

/* ---------- building the page ---------- */
var fid=0;
function field(b,html){ /* turn the tokens in one line into inputs */
  return html.replace(/\{([^{}]*)\}|\[([^\[\]]*\|[^\[\]]*)\]|<<([^<>]{1,40})>>/g,function(m,gap,ch,dd){
    var id='f'+(fid++);
    if(gap!==undefined){
      var open=gap==='?'||gap.indexOf('?')===0,w=open?14:Math.max(6,Math.min(26,gap.split('|')[0].length+3));
      return '<input type="text" class="tg'+(open?' open':'')+'" id="'+id+'" size="'+w+'" autocomplete="off" autocapitalize="off" spellcheck="false"'
        +(open?'':' data-a="'+esc(gap)+'"')+'>';
    }
    if(ch!==undefined){
      var ops=ch.split('|');
      return '<span class="tch" id="'+id+'">'+ops.map(function(o,i){var ok=o.charAt(0)==='*';return '<button type="button" data-v="'+i+'"'+(ok?' data-ok="1"':'')+'>'+(ok?o.slice(1):o)+'</button>'}).join('<i>/</i>')+'</span>';
    }
    return '<select class="tsel" id="'+id+'" data-a="'+esc(dd)+'"><option value=""></option>'+(b.opts||[]).map(function(o,i,all){var f=function(x){return String(x).split(' ')[0]},uniq=all.every(function(x,j){return j===i||f(x)!==f(o)}),v=uniq?f(o):String(o);return '<option value="'+esc(v)+'">'+esc(o)+'</option>'}).join('')+'</select>';
  });
}
function block(b,bi){
  if(b.h)return '<h3 class="trh">'+b.h+'</h3>';
  var h='<div class="trx'+(b.side?' side':'')+'" data-b="'+bi+'"><div class="trq">'+(b.n?'<span class="trn">'+b.n+'</span>':'')+'<div>'+b.q+'</div></div>';
  if(b.tip)h+='<div class="trtip"><b>TIP</b> '+b.tip+'</div>';
  if(b.remember)h+='<div class="trtip rem"><b>Remember</b> '+b.remember+'</div>';
  if(b.audio)[].concat(b.audio).forEach(function(n){h+='<div class="traud"><span>&#127911; Track '+(n<10?'0':'')+n+'</span><audio controls preload="none" src="'+track(n)+'"></audio></div>'});
  if(b.box)h+='<div class="trbox">'+b.box.map(function(w){return '<span>'+w+'</span>'}).join('')+'</div>';
  if(b.img)[].concat(b.img).forEach(function(src){h+='<div class="trimg"><img alt="" src="'+src+'"></div>'});
  if(b.text)h+='<div class="trtext">'+field(b,b.text)+'</div>';
  if(b.ex)h+='<p class="trex"><i>Example:</i> '+b.ex+'</p>';
  if(b.items){
    var tag=b.letters?'ol type="a"':'ol';
    h+='<'+tag+' class="tritems'+(b.cols?' cols':'')+'">'+b.items.map(function(it){return '<li>'+field(b,it)+'</li>'}).join('')+'</ol>';
  }
  if(b.mc)b.mc.forEach(function(q,k){
    var id='f'+(fid++);
    h+='<div class="trmc" id="'+id+'" data-a="'+q.a+'"><p>'+(b.mc.length>1||q.num?'<b>'+(q.num||k+1)+'</b> ':'')+q.t+'</p>'
      +q.o.map(function(o,j){return '<label><input type="radio" name="'+id+'" value="'+j+'"><span class="L">'+'ABC'.charAt(j)+'</span> '+o+'</label>'}).join('')+'</div>';
  });
  if(b.open)h+='<textarea class="topen" id="f'+(fid++)+'" rows="'+(b.rows||4)+'" placeholder="'+esc(b.open===true?'Write your answer here…':b.open)+'"></textarea>';
  var checkable=/data-a=|data-ok=/.test(h);
  h+='<div class="trbtns">';
  if(checkable)h+='<button type="button" class="tcheck">Check my answers</button><button type="button" class="tshow ghost" disabled>Show the answers</button><button type="button" class="treset ghost">Try again</button><span class="tres"></span>';
  if(b.sample)h+='<button type="button" class="tsample ghost">Show a sample answer</button>';
  if(!checkable&&!b.sample&&b.partner!==false)h+='<span class="tnote">&#128101; Do this with a partner or your teacher.</span>';
  h+='</div>';
  if(b.sample)h+='<div class="tsamp" style="display:none"><b>Sample answer</b><div>'+b.sample+'</div></div>';
  return h+'</div>';
}
function render(d){
  var i=ORDER.indexOf(P),prev=null,next=null,parts=(window.KET_TRAINING[T].parts);
  for(var k=i-1;k>=0;k--)if(parts[ORDER[k]]){prev=ORDER[k];break}
  for(k=i+1;k<ORDER.length;k++)if(parts[ORDER[k]]){next=ORDER[k];break}
  var isL=P.charAt(0)==='l',isS=P.charAt(0)==='s';
  var exam=isS?'speaking.html?t='+T+'&p='+P.slice(1):'test.html?t='+T+'&s='+P;
  var h='<div id="bar"><div class="bar-in"><div class="brand"><a href="index.html" style="color:#fff;opacity:.8;font-size:12.5px;text-decoration:none">&larr; Home</a>'
   +'<b>Training Test '+T+' &middot; '+NAMES[P]+'</b><small>Student: '+esc(gl('name'))+' ('+esc(gl('class'))+')</small></div>'
   +'<a class="tgo" href="'+exam+'">Exam Practice &rarr;</a></div></div>';
  h+='<main><div class="intro trintro"><h1><span class="trtag">Training Test '+T+'</span> '+NAMES[P]+'</h1>';
  if(d.intro)h+='<p><b>In this part, you:</b></p><ul>'+d.intro.map(function(x){return '<li><b>'+x[0]+'</b> '+x[1]+'</li>'}).join('')+'</ul>';
  h+='<p class="hint">Do each exercise, then press <b>Check my answers</b>. When you finish, go on to the <b>Exam Practice</b> at the bottom of the page.</p></div>';
  h+='<section class="part trpart'+(isL?' listen':'')+'">'+d.blocks.map(block).join('')+'</section>';
  h+='<div class="trnext"><div><h2>&#9989; Now do the Exam Practice</h2><p>'+(isS?'Practise '+NAMES[P]+' with the examiner\'s questions and record your answers.':'Exam Practice Test '+T+', '+NAMES[P]+'. Press &ldquo;I&rsquo;m ready&rdquo; to start the 7-minute timer.')+'</p></div>'
   +'<a class="big" href="'+exam+'">Start Exam Practice &rarr;</a></div>';
  h+='<div class="trpn">'+(prev?'<a href="training.html?t='+T+'&p='+prev+'">&larr; Training: '+NAMES[prev]+'</a>':'<span></span>')
   +(next?'<a href="training.html?t='+T+'&p='+next+'">Training: '+NAMES[next]+' &rarr;</a>':'<span></span>')+'</div></main>';
  document.getElementById('app').innerHTML=h;document.title='Training Test '+T+' – '+NAMES[P];
  restore();wire();
}

/* ---------- saving what students typed ---------- */
function restore(){
  $$('input.tg,textarea.topen,select.tsel').forEach(function(el){if(saved[el.id]!=null)el.value=saved[el.id]});
  $$('.tch').forEach(function(el){var v=saved[el.id];if(v!=null)$$('button',el).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===String(v))})});
  $$('.trmc').forEach(function(el){var v=saved[el.id];if(v!=null){var r=$('input[value="'+v+'"]',el);if(r)r.checked=true}});
}
function wire(){
  document.addEventListener('input',function(e){var t=e.target;if(t.matches('input.tg,textarea.topen')){saved[t.id]=t.value;save();clearMark(t)}});
  document.addEventListener('change',function(e){var t=e.target;
    if(t.matches('select.tsel')){saved[t.id]=t.value;save();clearMark(t)}
    if(t.type==='radio'){var mc=t.closest('.trmc');saved[mc.id]=t.value;save();clearMark(mc)}});
  document.addEventListener('click',function(e){
    var b=e.target.closest('.tch button');
    if(b){var g=b.parentNode;$$('button',g).forEach(function(x){x.classList.toggle('on',x===b)});saved[g.id]=b.getAttribute('data-v');save();clearMark(g);return}
    var x=e.target.closest('.trx');if(!x)return;
    if(e.target.classList.contains('tcheck'))check(x);
    else if(e.target.classList.contains('tshow'))showAns(x);
    else if(e.target.classList.contains('treset'))reset(x);
    else if(e.target.classList.contains('tsample')){var sp=$('.tsamp',x),on=sp.style.display==='none';sp.style.display=on?'block':'none';e.target.textContent=on?'Hide the sample answer':'Show a sample answer'}
  });
}
function clearMark(el){el.classList.remove('ok','bad');var x=el.closest('.trx');if(x){var r=$('.tres',x);if(r)r.textContent=''}}
function fields(x){return $$('input.tg[data-a],select.tsel,.tch,.trmc',x).filter(function(el){return !el.classList.contains('tch')||$('[data-ok]',el)})}
function right(el){
  if(el.classList.contains('tch')){var on=$('button.on',el);return !!(on&&on.hasAttribute('data-ok'))}
  if(el.classList.contains('trmc')){var r=$('input:checked',el);return !!(r&&r.value===el.getAttribute('data-a'))}
  var v=norm(el.value),ns=function(x){return x.replace(/[\s\u00a3]/g,'')};return v!==''&&el.getAttribute('data-a').split('|').some(function(a){a=norm(a);return a===v||ns(a)===ns(v)||(el.tagName==='SELECT'&&a.split(' ')[0]===v)});
}
function check(x){
  var fs=fields(x),n=0;fs.forEach(function(el){var ok=right(el);if(ok)n++;el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok)});
  var r=$('.tres',x);r.innerHTML=(n===fs.length?'&#127881; ':'')+'<b>'+n+' / '+fs.length+'</b> correct'+(n<fs.length?' &middot; try the red ones again':'');
  r.className='tres '+(n===fs.length?'all':'some');$('.tshow',x).disabled=false;
}
function showAns(x){
  fields(x).forEach(function(el){
    if(el.classList.contains('tch'))$$('button',el).forEach(function(b){b.classList.toggle('on',b.hasAttribute('data-ok'))});
    else if(el.classList.contains('trmc')){var r=$('input[value="'+el.getAttribute('data-a')+'"]',el);if(r)r.checked=true}
    else if(el.tagName==='SELECT'){var a0=el.getAttribute('data-a').split('|')[0];el.value=a0;if(el.value!==a0)el.value=a0.split(' ')[0]}
    else if(!right(el))el.value=el.getAttribute('data-a').split('|')[0];
    el.classList.remove('bad');el.classList.add('shown');
  });
  var r=$('.tres',x);r.textContent='Answers shown in blue.';r.className='tres';
}
function reset(x){
  $$('input.tg,textarea.topen,select.tsel',x).forEach(function(el){el.value='';delete saved[el.id]});
  $$('.tch button',x).forEach(function(b){b.classList.remove('on')});
  $$('.trmc input',x).forEach(function(r){r.checked=false});
  $$('.ok,.bad,.shown',x).forEach(function(el){el.classList.remove('ok','bad','shown')});
  $$('.tch,.trmc',x).forEach(function(el){delete saved[el.id]});save();
  var r=$('.tres',x);if(r){r.textContent='';r.className='tres'}var sb=$('.tshow',x);if(sb)sb.disabled=true;
}
})();
