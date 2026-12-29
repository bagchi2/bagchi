/* Optional metadata adaptation. Defaults to noindex for this authorized demo
   until the new owner configures their domain and swaps the content. */
(function(){
  var cfg=window.PORTFOLIO_CONFIG||{};
  document.addEventListener('DOMContentLoaded',function(){
    var canonical=document.querySelector('link[rel="canonical"]');
    if(!canonical)return;
    if(!cfg.siteUrl){
      canonical.remove();
      var robots=document.querySelector('meta[name=robots]')||document.createElement('meta');
      robots.name='robots'; robots.content='noindex,follow'; document.head.append(robots);
      return;
    }
    var url=new URL(canonical.href);
    var domain=String(cfg.siteUrl).replace(/\/$/,'');
    var leaf=location.pathname.split('/').pop() || 'index.html';
    canonical.href=domain+'/'+leaf;
    var nodes=document.querySelectorAll('meta[property="og:url"],meta[property="og:image"],meta[name="twitter:image"]');
    nodes.forEach(function(el){var old=el.getAttribute('content')||'';if(old.startsWith('https://therishithakor.com'))el.content=domain+(old.includes('/og.jpg')?'/assets/images/og.jpg'+(old.includes('?')?'?'+old.split('?')[1]:''):'/'+leaf)});
    document.querySelectorAll('meta[name=robots]').forEach(function(el){el.remove()});
    var structured=document.querySelector('script[type="application/ld+json"]');
    if(structured) structured.textContent=structured.textContent.replaceAll('https://therishithakor.com',domain);
  });
})();
