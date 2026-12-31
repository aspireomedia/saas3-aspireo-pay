(function(){
  var nav=document.querySelector('.nav');
  if(nav)addEventListener('scroll',function(){nav.classList.toggle('is-s',scrollY>10)},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  function count(el){var t=+el.dataset.count,s=el.dataset.suf||'',d=1100,t0=performance.now();
    (function f(n){var p=Math.min((n-t0)/d,1);el.textContent=Math.round(t*p).toLocaleString('en-US')+s;if(p<1)requestAnimationFrame(f)})(t0)}
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  document.querySelectorAll('[data-t]').forEach(function(list){
    var btns=list.querySelectorAll('[data-k]'),box=document.querySelector(list.dataset.t);
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-selected',x===b)});
      box.querySelectorAll('[data-p]').forEach(function(p){p.hidden=p.dataset.p!==b.dataset.k})})})});
  document.querySelectorAll('.acc details').forEach(function(d){d.addEventListener('toggle',function(){
    if(d.open)document.querySelectorAll('.acc details').forEach(function(o){if(o!==d)o.open=false})})});
  var m=document.querySelector('.burger'),nl=document.querySelector('.nav__links');
  if(m&&nl)m.addEventListener('click',function(){nl.classList.toggle('open')});
})();
(function(){
  var r=document.getElementById('vol');if(!r)return;
  var o1=document.getElementById('vol-v'),o2=document.getElementById('fee-a'),o3=document.getElementById('fee-b'),o4=document.getElementById('fee-s');
  function f(n){return 'Rp '+Math.round(n).toLocaleString('en-US')}
  function go(){var v=+r.value*1000000,a=v*0.029,b=v*0.0175;
    r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');
    o1.textContent=f(v);o2.textContent=f(a);o3.textContent=f(b);o4.textContent=f(a-b)}
  r.addEventListener('input',go);go();
})();
