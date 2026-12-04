/* main.js (Phase 2: assets/js/main.js) */
(()=>{const d=document,h=d.querySelector('.hdr');
/* header scroll state */
const sc=()=>h.classList.toggle('on',scrollY>24);sc();addEventListener('scroll',sc,{passive:true});
/* FAQ accordion */
d.querySelectorAll('.q button').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));d.getElementById(b.getAttribute('aria-controls')).hidden=o}));
/* fade-up once per section */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
d.querySelectorAll('.fu').forEach(e=>io.observe(e));
/* CTA tracking hook: custom DOM event + dataLayer push (GA4 / Meta / TikTok pixels can listen; none installed) */
d.querySelectorAll('a[data-source]').forEach(a=>a.addEventListener('click',()=>{const detail={source:a.dataset.source,href:a.href};
d.dispatchEvent(new CustomEvent('zeco:telegram_click',{detail}));(window.dataLayer=window.dataLayer||[]).push({event:'telegram_click',cta_source:detail.source})}));
if(!d.querySelector('.bar')||!d.querySelector('.hero'))return;/* sticky bar: show after hero, hide while another primary CTA is in view */
const bar=d.querySelector('.bar'),seen=new Set();let past=false;const up=()=>bar.classList.toggle('show',past&&!seen.size);
new IntersectionObserver(es=>{past=!es[0].isIntersecting;up()}).observe(d.querySelector('.hero'));
const w=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));up()});
d.querySelectorAll('[data-watch]').forEach(e=>w.observe(e));
})();
