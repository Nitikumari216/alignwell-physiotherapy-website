import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export default function CTA() { return <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow light">LET'S GET YOU MOVING</span><h2>Ready to take the<br/>next step in your recovery?</h2><p>Tell us what you need. We'll help you find a good place to start.</p></div><Link to="/contact" className="button button-light">Book an appointment <ArrowUpRight size={17}/></Link></div></section>; }
