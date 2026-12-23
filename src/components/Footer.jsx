import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Activity size={21}/></span><span>align<span className="brand-light">well</span><small>PHYSIOTHERAPY & REHAB</small></span></Link><p className="footer-copy">Helping you move with confidence through thoughtful, personalised physiotherapy and rehabilitation.</p><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin/></a></div></div>
    <div><h4>Explore</h4><Link to="/">Home</Link><Link to="/about">About us</Link><Link to="/contact">Contact us</Link></div>
    <div><h4>Get in touch</h4><p><MapPin/> 24 Wellness Avenue, New Delhi, India</p><p><Phone/> +91 98765 43210</p><p><Mail/> hello@alignwell.example</p></div>
    <div className="footer-note"><span className="eyebrow">YOUR NEXT STEP</span><h3>Small steps.<br/>Stronger tomorrows.</h3><Link to="/contact" className="text-link">Book an appointment <ArrowUpRight size={16}/></Link></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} AlignWell Physiotherapy & Rehabilitation.</span><span>Designed with care for better movement.</span></div></footer>;
}
