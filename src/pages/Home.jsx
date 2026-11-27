
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Code2, Globe, ShoppingCart, Utensils, Wrench, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { projects, services } from '../data';
import ProjectCard from '../components/ProjectCard';
import { WhatsApp } from '../components/Layout';
import SEO from '../components/SEO';

const icons = { Globe, Utensils, ShoppingCart, Code2, Wrench, RefreshCw };

export default function Home() {
  return (
    <>
      <SEO
        title="Website Development Company"
        description="Hemtak creates modern business websites, restaurant websites, e-commerce stores and custom web applications."
        path="/"
      />

      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15}/> Your trusted web development partner</span>
            <h1>Build your business online with <em>Hemtak.</em></h1>
            <p>We create stunning, fast and reliable websites for businesses of every kind — from restaurants to e-commerce and beyond. Get your website, grow your business and stay ahead in the digital world.</p>
            <div className="hero-actions">
              <Link className="btn primary" to="/projects">Explore our projects <ArrowRight size={17}/></Link>
              <Link className="btn outline" to="/about">About Hemtak <ArrowUpRight size={17}/></Link>
            </div>
            <div className="hero-proof">
              <span><CheckCircle2/> Custom-built websites</span>
              <span><CheckCircle2/> Ongoing support</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="glow"/>
            <div className="screen screen-back">
              <div className="screen-top"/>
              <div className="screen-lines"/>
              <div className="screen-tile"/>
            </div>
            <div className="screen screen-front">
              <div className="screen-top">
                <b>HEMTAK</b><span>Home　 Menu　 About</span>
              </div>
              <div className="food-photo">
                <span>Good Food.<br/>Good Mood.</span>
              </div>
            </div>
            <div className="float-chip chip-one">✦ Websites that work</div>
            <div className="float-chip chip-two">↗ Built to grow</div>
          </div>
        </section>

        <section className="service-strip wrap">
          {services.map(([ic, name]) => {
            const I = icons[ic];
            return (
              <div className="strip-item" key={name}>
                <I/><span>{name}</span>
              </div>
            );
          })}
        </section>

        <section className="section wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A glimpse of our work</span>
              <h2>Our <em>featured</em> projects</h2>
              <p>Explore a few website experiences created for businesses.</p>
            </div>
            <Link className="text-link desktop-only" to="/projects">View all projects <ArrowUpRight/></Link>
          </div>
          <div className="projects-grid">
            {projects.map(p => <ProjectCard key={p.slug} project={p}/>)}
          </div>
          <Link className="btn outline center-btn" to="/projects">Explore all projects <ArrowRight size={17}/></Link>
        </section>

        <section className="why-section">
          <div className="wrap why-grid">
            <div>
              <span className="eyebrow">Why Hemtak</span>
              <h2>More than a website.<br/><em>A partner in your growth.</em></h2>
              <p>From the first idea to launch and beyond, we help your business build a strong, dependable presence online.</p>
              <Link to="/about" className="text-link">Know more about us <ArrowUpRight/></Link>
            </div>
            <div className="why-points">
              <div><b>01</b><span><strong>Made for your business</strong><small>Thoughtful design tailored to your brand and audience.</small></span></div>
              <div><b>02</b><span><strong>Built for real-world use</strong><small>Responsive experiences for mobile, tablet and desktop.</small></span></div>
              <div><b>03</b><span><strong>Support beyond launch</strong><small>Maintenance and improvements as your business grows.</small></span></div>
            </div>
          </div>
        </section>

        <section className="contact-band wrap">
          <div>
            <span className="eyebrow">Have a project in mind?</span>
            <h2>Let's build something <em>great.</em></h2>
            <p>Tell us what your business needs. We'll take it from there.</p>
          </div>
          <WhatsApp>Start a WhatsApp enquiry</WhatsApp>
        </section>
      </main>
    </>
  );
}
