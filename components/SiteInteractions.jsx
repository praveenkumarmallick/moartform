'use client';

import { useEffect } from 'react';
import emailjs from '@emailjs/browser';

export default function SiteInteractions({page}) {
  useEffect(() => {
    const cleanups = [];
    const on = (el, event, fn) => {
      if (!el) return;
      el.addEventListener(event, fn);
      cleanups.push(()=>el.removeEventListener(event,fn));
    };
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.main-nav');
    if (burger && nav) {
      const close = () => { nav.classList.remove('open'); burger.classList.remove('active'); burger.setAttribute('aria-expanded','false'); };
      on(burger,'click',()=>{const open=nav.classList.toggle('open');burger.classList.toggle('active',open);burger.setAttribute('aria-expanded',String(open));});
      nav.querySelectorAll('a').forEach(el=>on(el,'click',close));
      on(window,'resize',()=>{if(window.innerWidth>1100) close();});
      on(document,'keydown',e=>{if(e.key==='Escape')close();});
    }

    // Keep server-rendered content visible if JavaScript is disabled; animate
    // off-screen sections only once the browser can observe their visibility.
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, {threshold:0.1});
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.remove('in');
          observer.observe(el);
        }
      });
      cleanups.push(()=>observer.disconnect());
    }

    if (page === 'index') {
      const cards = [...document.querySelectorAll('.testi-card')];
      let current=0;
      const show = step => {
        if (!cards.length) return;
        current=(current+step+cards.length)%cards.length;
        cards.forEach((card,i)=>card.classList.toggle('active',i===current));
      };
      on(document.querySelector('.testi-prev'),'click',()=>show(-1));
      on(document.querySelector('.testi-next'),'click',()=>show(1));
    }

    if (page === 'contact') {
      document.querySelectorAll('.faq-item').forEach(item => {
        const q=item.querySelector('.faq-q'), a=item.querySelector('.faq-a');
        if(!q||!a)return;
        on(q,'click',()=>{
          const isOpen=item.classList.contains('open');
          document.querySelectorAll('.faq-item.open').forEach(o=>{
            o.classList.remove('open');
            const answer=o.querySelector('.faq-a');
            if(answer)answer.style.maxHeight='';
          });
          if(!isOpen){ item.classList.add('open'); a.style.maxHeight=a.scrollHeight+'px'; }
        });
      });
      const form = document.getElementById('contactForm');
      if (form) {
        let submitting=false;
        on(form,'submit',async e=>{
          e.preventDefault();
          if(submitting)return;
          const button=form.querySelector('button[type="submit"]');
          submitting=true;
          if(button)button.disabled=true;
          try {
            await emailjs.sendForm('service_moartform','template_6be1vde',form,{publicKey:'0dLAQSoivtMDfTXY_'});
            alert('Message sent successfully!');
            form.reset();
          } catch { alert('Failed to send message. Please try again or contact us directly.'); }
          finally { submitting=false; if(button)button.disabled=false; }
        });
      }
    }
    return ()=>cleanups.forEach(fn=>fn());
  },[page]);
  return null;
}
