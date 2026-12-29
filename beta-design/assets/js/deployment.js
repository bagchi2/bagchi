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
        var domain=String(cfg.siteUrl).replace(/\/$/,'');
    var leaf=location.pathname.split('/').pop() || 'index.html'; if(leaf==='index.html')leaf='';
    canonical.href=domain+'/'+leaf;
    var nodes=document.querySelectorAll('meta[property="og:url"],meta[property="og:image"],meta[property="og:image:secure_url"],meta[name="twitter:image"]');
    nodes.forEach(function(el){var old=el.getAttribute('content')||'';if(!/^https?:/.test(old))el.content=domain+'/'+(old.includes('og.jpg')?old:leaf)});
    var structured=document.querySelector('script[type="application/ld+json"]');
    if(structured) structured.textContent=structured.textContent.replaceAll('https://therishithakor.com',domain);
  });
})();
