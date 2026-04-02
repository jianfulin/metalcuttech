// tiny helper: set active nav item
(function(){
  const path = location.pathname.replace(/\/$/, '');
  document.querySelectorAll('nav.menu a').forEach(a=>{
    const href = a.getAttribute('href');
    if(!href) return;
    const normalized = href.replace(/\/$/, '');
    if(normalized === path || (path==='' && normalized==='/')) a.classList.add('active');
  });
})();
