import React from 'react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Activity, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Activity size={21}/></span><span>align<span className="brand-light">well</span><small>PHYSIOTHERAPY & REHAB</small></span></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/about" onClick={close}>About Us</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
        <Link className="nav-cta" to="/contact" onClick={close}>Book a visit <ArrowUpRight size={16}/></Link>
      </nav>
    </div>
  </header>;
}
