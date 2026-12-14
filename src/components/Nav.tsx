'use client';
import {useEffect,useState} from 'react';
import {useTheme} from './ThemeProvider';
const links=[['#about','About'],['#salesforce','Salesforce'],['#experience','Experience'],['#projects','Projects'],['#skills','Skills'],['#education','Education'],['#contact','Contact']];
export default function Nav(){
 const [scrolled,setScrolled]=useState(false),[active,setActive]=useState(''),[open,setOpen]=useState(false); const {theme,toggle}=useTheme();
 useEffect(()=>{const fn=()=>{setScrolled(window.scrollY>24);const current=links.slice().reverse().find(([id])=>{const el=document.querySelector(id);return el&&el.getBoundingClientRect().top<180});setActive(current?.[0]||'')};window.addEventListener('scroll',fn,{passive:true});fn();return()=>window.removeEventListener('scroll',fn)},[]);
 return <header className={`nav-wrap ${scrolled?'nav-scrolled':''}`}><nav className="nav container"><a className="brand text-shimmer" href="#home" aria-label="Abhishek home">A</a><div className="nav-links">{links.map(([href,label])=><a key={href} className={active===href?'active':''} href={href}>{label}</a>)}</div><div className="nav-actions"><button className="theme-toggle" onClick={toggle} aria-label="Toggle color theme" title={`Switch to ${theme==='dark'?'light':'dark'} mode`}>{theme==='dark'?'☀':'☾'}<span>{theme==='dark'?'Light':'Dark'}</span></button><a className="button button-small button-outline resume-link" href="/api/download-resume">Resume ↓</a><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?'✕':'☰'}</button></div></nav>{open&&<div className="mobile-menu">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a href="/api/download-resume">Download resume ↓</a></div>}</header>
}
