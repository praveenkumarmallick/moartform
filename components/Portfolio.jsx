'use client';

import { useEffect, useRef, useState } from 'react';
import categories from '../data/categories.json';

const labelFor = key => categories.find(c => c.key === key)?.label || key;
const altFor = p => p.title + ' — ' + labelFor(p.category) + ' project in ' + p.location;

function SafeImage({src, alt, className, onLoad}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="project-image-placeholder" role="img" aria-label={alt + ': photo unavailable'}>Photo unavailable</div>;
  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" onLoad={onLoad} onError={() => setFailed(true)} />;
}

export default function Portfolio({ projects, mode }) {
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const lastFocused = useRef(null);
  const activeProject = projects.find(p => p.id === selected);
  const qty = activeProject?.images?.length || 0;

  const visible = mode === 'home' ? projects.slice(0, 8)
    : mode === 'construction' ? projects.slice(0, 4)
    : projects.filter(p => category === 'all' || p.category === category);

  function open(p) {
    lastFocused.current = document.activeElement;
    setImageIndex(0);
    setSelected(p.id);
  }
  useEffect(() => {
    if (mode !== 'portfolio') return;
    const id = Number(new URLSearchParams(window.location.search).get('project'));
    if (id && projects.some(p => p.id === id)) { setSelected(id); setImageIndex(0); }
  }, [mode, projects]);

  useEffect(() => {
    if (!activeProject) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    function keydown(e) {
      if (e.key === 'Escape') setSelected(null);
      if (qty > 1 && ['ArrowLeft','ArrowRight'].includes(e.key)) {
        e.preventDefault();
        setImageIndex(i => (i + (e.key === 'ArrowRight' ? 1 : -1) + qty) % qty);
      }
      if (e.key === 'Tab') {
        const focusable = [...(dialog.current?.querySelectorAll('button:not([disabled]), a[href]') || [])];
        if (!focusable.length) return;
        const first = focusable[0], last = focusable.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', keydown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', keydown);
      lastFocused.current?.focus?.();
    };
  }, [activeProject, qty]);

  const activate = p => e => {
    if (e.type === 'click' || ['Enter',' '].includes(e.key)) {
      e.preventDefault();
      open(p);
    }
  };
  let instagram = '';
  if (activeProject?.instagram_url) {
    try {
      const url = new URL(activeProject.instagram_url);
      if (url.protocol === 'https:' && ['instagram.com','www.instagram.com'].includes(url.hostname)) instagram = url.href;
    } catch { /* Invalid external link stays hidden. */ }
  }
  if (mode === 'construction') return <div className="projects-grid" id="constructionProjectsGrid">
    {visible.map(p => <div className="pconstr-card reveal in" key={p.id}>
      <SafeImage src={p.images[0]} alt={altFor(p)} />
      <div className="pconstr-info"><h4>{p.title}</h4><div className="loc">{p.location}</div><a href={'/projects?project='+p.id} className="view-link">View Project →</a></div>
    </div>)}
  </div>;

  return <>
    {mode === 'portfolio' && <div className="filters" id="filterBar" role="group" aria-label="Project category filters">
      {categories.map(c => <button key={c.key} type="button" className={'filter-btn'+(category === c.key ? ' active':'')} aria-pressed={category === c.key} onClick={()=>setCategory(c.key)}>{c.label} <span className="count">{c.key === 'all' ? projects.length : projects.filter(p=>p.category===c.key).length}</span></button>)}
    </div>}
    <div className="projects-grid" id={mode==='home' ? 'homeProjectsGrid':'projectsGrid'} aria-label={mode==='home' ? 'Featured projects gallery':'Project gallery'} aria-live="polite" hidden={!visible.length}>
      {visible.map(p => mode==='home'
        ? <article key={p.id} className="project-card reveal in" tabIndex={0} role="button" aria-label={'View '+altFor(p)} onClick={activate(p)} onKeyDown={activate(p)}>
            <div className="thumb"><SafeImage src={p.images[0]} alt={altFor(p)} /></div>
            <div className="project-info"><h4>{p.title}</h4><div className="loc">{p.location}</div><a href={'/projects?project='+p.id} className="view-link" onClick={e=>{e.stopPropagation();e.preventDefault();open(p);}}>View Project <span aria-hidden="true">→</span></a></div>
          </article>
        : <article key={p.id} data-category={p.category} className="project-card is-visible" tabIndex={0} role="button" aria-label={'View '+altFor(p)} onClick={activate(p)} onKeyDown={activate(p)}>
            <div className="card-media loaded"><SafeImage src={p.images[0]} alt={altFor(p)} className="loaded" /></div>
            <span className="card-badge">{labelFor(p.category)}</span>
            <div className="card-body"><h3>{p.title}</h3><div className="loc">{p.location}</div><span className="card-view">View Project →</span></div>
          </article>
      )}
    </div>
    {!visible.length && <div className="no-results"><h3>No projects found</h3><p>{mode==='portfolio' ? 'Try selecting a different category.':'Check back soon.'}</p></div>}
    {activeProject && <div className="lightbox is-open" id="lightbox" ref={dialog} role="dialog" aria-modal="true" aria-label="Project image viewer">
      <div className="lightbox-backdrop" onClick={()=>setSelected(null)} />
      <button type="button" ref={closeButton} className="lb-close" aria-label="Close viewer" onClick={()=>setSelected(null)}>×</button>
      {qty > 1 && <><button type="button" className="lb-nav lb-prev" aria-label="Previous image" onClick={()=>setImageIndex(i=>(i+qty-1)%qty)}>❮</button><button type="button" className="lb-nav lb-next" aria-label="Next image" onClick={()=>setImageIndex(i=>(i+1)%qty)}>❯</button></>}
      <figure className="lightbox-content">
        <SafeImage key={activeProject.id+':'+imageIndex} src={activeProject.images[imageIndex]} alt={activeProject.title + (qty?' - image '+(imageIndex+1)+' of '+qty:'')} />
        <figcaption><span className="lb-category">{labelFor(activeProject.category)}</span><h3>{activeProject.title}</h3><span className="lb-location">{activeProject.location}</span>
          {instagram && <a className="lb-instagram" href={instagram} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-instagram" aria-hidden="true" /> View this project on Instagram</a>}
        </figcaption>
      </figure>
    </div>}
  </>;
}
