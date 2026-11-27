import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MessageCircle, ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
const wa = 'https://wa.me/919540456228?text='+encodeURIComponent('Hello Hemtak! I would like to enquire about a website.');
export function WhatsApp({ children='Chat on WhatsApp', className='' }) { return <a className={`btn whatsapp ${className}`} href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{children}<ArrowUpRight size={16}/></a>; }
export default function Layout({ children }) {
 const [open,setOpen]=useState(false);
 return <><header className="header"><div className="nav wrap"><Link to="/" className="brand"><img src="/logo.svg" alt="Hemtak — Build Grow Maintain"/></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><nav className={open?'navlinks open':'navlinks'}><NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink><NavLink to="/about" onClick={()=>setOpen(false)}>About</NavLink><NavLink to="/services" onClick={()=>setOpen(false)}>Services</NavLink><NavLink to="/projects" onClick={()=>setOpen(false)}>Projects</NavLink><NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink></nav><WhatsApp className="nav-cta">Chat on WhatsApp</WhatsApp></div></header>{children}<footer className="footer"><div className="wrap footer-inner"><Link to="/" className="brand"><img src="/logo.svg" alt="Hemtak"/></Link><div className="footer-links"><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link></div><span>© {new Date().getFullYear()} Hemtak. All rights reserved.</span></div></footer><a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a></>;
}
