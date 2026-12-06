
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Code2, Globe, ShoppingCart, Utensils, Wrench, RefreshCw, Sparkles, CheckCircle2, Pin } from 'lucide-react';
import { projects, services } from '../data';
import ProjectCard from '../components/ProjectCard';
import { WhatsApp } from '../components/Layout';
import SEO from '../components/SEO';

const svgIcon = (children) => (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>{children}</svg>
);

const Instagram = svgIcon(<><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></>);
const Facebook = svgIcon(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>);
const Linkedin = svgIcon(<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>);

const icons = { Globe, Utensils, ShoppingCart, Code2, Wrench, RefreshCw };

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/hemtak.digital/', icon: Instagram, detail: 'Follow our latest work and updates' },
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook, detail: 'Demo link — update with your page' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin, detail: 'Demo link — update with your profile' },
  { name: 'Pinterest', href: 'https://www.pinterest.com/', icon: Pin, detail: 'Demo link — update with your profile' }
];

export default function Home() {
  return (
    <>
      <SEO
        title="Build. Grow. Maintain."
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

        <section className="social-section wrap" aria-labelledby="social-heading">
          <div className="social-heading">
            <span className="eyebrow">Stay connected</span>
            <h2 id="social-heading">Follow <em>Hemtak</em> on social media</h2>
            <p>See our latest website projects, creative ideas and digital updates.</p>
          </div>
          <div className="social-grid">
            {socialLinks.map(({ name, href, icon: Icon, detail }) => (
              <a
                className="social-card"
                href={href}
                key={name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} — ${detail}`}
                title={`${name} — ${detail}`}
              >
                <Icon aria-hidden="true" />
                <span><strong>{name}</strong><small>{detail}</small></span>
                <ArrowUpRight className="social-arrow" aria-hidden="true" />
              </a>
            ))}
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
