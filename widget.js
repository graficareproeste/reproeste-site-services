(function(){
  if (document.getElementById('repro-chatbot')) return;
  const container = document.createElement('div');
  container.id = 'repro-chatbot';
  container.setAttribute('data-mode', 'widget');
  document.body.appendChild(container);

  const ensureLink = (href) => {
    if ([...document.querySelectorAll('link')].some(l => l.href.includes(href))) return;
    const link = document.createElement('link'); link.rel='stylesheet'; link.href=href; document.head.appendChild(link);
  };
  const ensureScript = (src, cb) => {
    if ([...document.querySelectorAll('script')].some(s => s.src.includes(src))) { cb && cb(); return; }
    const s = document.createElement('script'); s.src=src; s.defer=true; s.onload=cb; document.head.appendChild(s);
  };

  ensureLink('/chatbot/assets/chatbot.css');
  ensureScript('/chatbot/assets/config.js', () => ensureScript('/chatbot/assets/chatbot.js'));
})();