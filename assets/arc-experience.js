/* ARC Corporate Experience — progressive enhancement; no external dependencies */
(()=>{const motion=window.matchMedia('(prefers-reduced-motion: reduce)');if(!('IntersectionObserver' in window)||motion.matches)return;
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('arc-reveal-in');observer.unobserve(entry.target)}}},{threshold:.08});
// Leave heroes, cards, and controls untouched; animate section headings once.
document.querySelectorAll('main .section .section-title').forEach(el=>{if(el.getBoundingClientRect().top>=window.innerHeight)observer.observe(el)});
motion.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();document.querySelectorAll('.arc-reveal-in').forEach(el=>el.classList.remove('arc-reveal-in'))}});
})();
