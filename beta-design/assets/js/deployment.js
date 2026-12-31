(function(){
  var cfg=window.PORTFOLIO_CONFIG||{};
  document.addEventListener('DOMContentLoaded',function(){
    var canonical=document.querySelector('link[rel="canonical"]'); if(!canonical)return;
    var robots=document.querySelector('meta[name="robots"]');
    if(!cfg.siteUrl){canonical.remove(); if(robots)robots.content='noindex,follow';return;}
    var domain=String(cfg.siteUrl).replace(/\/$/,'')+'/';
    var leaf=location.pathname.split('/').pop()||'index.html';if(leaf==='index.html')leaf='';
    canonical.href=domain+leaf;if(robots)robots.content='index,follow,max-image-preview:large';
    document.querySelectorAll('meta[property="og:url"],meta[property="og:image"],meta[property="og:image:secure_url"],meta[name="twitter:image"]').forEach(function(el){var v=el.content||''; if(el.getAttribute('property')==='og:url')el.content=domain+leaf;else if(v&&!/^https?:/.test(v))el.content=new URL(v,domain).href;});
  });
})();
