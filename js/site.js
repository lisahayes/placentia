(function(){
  var d=document,root=d.documentElement;
  var btn=d.getElementById('menuBtn'),drawer=d.getElementById('mobDrawer'),ov=d.getElementById('mobOverlay'),cl=d.getElementById('mobClose');
  function setOpen(o){
    if(!drawer)return;
    drawer.classList.toggle('open',o);ov.classList.toggle('open',o);root.classList.toggle('no-scroll',o);
    btn.setAttribute('aria-expanded',o?'true':'false');
    if(o&&cl)cl.focus();else if(!o&&btn)btn.focus();
  }
  if(btn){btn.addEventListener('click',function(){setOpen(true)});}
  if(cl){cl.addEventListener('click',function(){setOpen(false)});}
  if(ov){ov.addEventListener('click',function(){setOpen(false)});}
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('open'))setOpen(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>768&&drawer&&drawer.classList.contains('open')){drawer.classList.remove('open');ov.classList.remove('open');root.classList.remove('no-scroll');}});
  d.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){
      var item=q.parentNode,a=item.querySelector('.faq-a'),open=item.classList.toggle('open');
      q.setAttribute('aria-expanded',open?'true':'false');
      a.style.maxHeight=open?a.scrollHeight+'px':'0px';
    });
  });
})();
