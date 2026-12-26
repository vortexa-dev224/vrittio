(function(){
var t=document.createElement('div');t.className='toast';document.body.appendChild(t);
function toast(m){t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('show')},1800)}
var bn=document.documentElement.lang==='bn';
document.addEventListener('click',function(e){
 var a=e.target.closest('[data-soon]');
 if(a){e.preventDefault();toast(document.documentElement.lang==='bn'?'শীঘ্রই আসছে':'Coming soon')}
});
var s=document.querySelector('.search');
if(s)s.addEventListener('submit',function(e){e.preventDefault();var q=s.querySelector('input').value;location.href=(document.body.dataset.root||'')+'scholarships.html?q='+encodeURIComponent(q)});
// language toggle
var L=document.getElementById('lang');
function apply(l){
 document.documentElement.lang=l;
 document.querySelectorAll('[data-bn]').forEach(function(el){
  if(!el.dataset.en)el.dataset.en=el.textContent;
  el.textContent=l==='bn'?el.dataset.bn:el.dataset.en;
 });
 if(L)L.textContent=l==='bn'?'বাং ▾':'EN ▾';
 try{localStorage.setItem('lang',l)}catch(x){}
}
if(L){L.addEventListener('click',function(){apply(document.documentElement.lang==='bn'?'en':'bn')});
 try{if(localStorage.getItem('lang')==='bn')apply('bn')}catch(x){}}
// carousel arrows
document.querySelectorAll('[data-car]').forEach(function(b){b.addEventListener('click',function(){
 var c=document.querySelector('.car');c.scrollBy({left:+b.dataset.car*340,behavior:'smooth'})})});
// PWA
if('serviceWorker' in navigator){navigator.serviceWorker.register((document.body.dataset.root||'')+'sw.js').catch(function(){})}
})();
