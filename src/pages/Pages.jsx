
import React from 'react';
import SEO from '../components/SEO';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle
} from 'lucide-react';

import { projects, services } from '../data';
import ProjectCard from '../components/ProjectCard';
import { WhatsApp } from '../components/Layout';


export function About() {
  return (
    <PageIntro
      label="About Hemtak"
      title={<>We help businesses <em>move forward.</em></>}
      text="Hemtak is a web development company helping businesses build a strong digital presence with modern websites and dependable ongoing support."
      seoTitle="About Hemtak"
      seoDescription="Learn about Hemtak, our web development services and our approach to building modern business websites."
      path="/about"
    >
      <div className="about-panel">
        <h3>Build · Grow · Maintain</h3>
        <p>
          We believe a great website should do more than look good.
          It should communicate clearly, work smoothly and help your
          business earn trust. Whether you're starting fresh or
          improving an existing website, we're here to help at every step.
        </p>
        <WhatsApp>Discuss your project</WhatsApp>
      </div>
    </PageIntro>
  );
}


export function Services() {
  return (
    <PageIntro
      label="What we do"
      title={<>Digital solutions for <em>every ambition.</em></>}
      text="From a simple business website to a custom web application, we build digital experiences that fit your needs."
      seoTitle="Website Development Services"
      seoDescription="Explore Hemtak services including business websites, restaurant websites, e-commerce development and website maintenance."
      path="/services"
    >
      <div className="service-grid">
        {services.map(([ic, n, d], i) => (
          <article className="service-card" key={n}>
            <span className="service-number">0{i + 1}</span>
            <h3>{n}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </PageIntro>
  );
}


export function Projects() {
  return (
    <PageIntro
      label="Our work"
      title={<>A look at what we've <em>built.</em></>}
      text="Browse our sample projects. Select any project to open its website in a full-screen preview."
      seoTitle="Website Development Portfolio"
      seoDescription="Explore Hemtak website development projects and modern digital experiences."
      path="/projects"
    >
      <div className="projects-grid all-projects">
        {projects.map(p => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </PageIntro>
  );
}


export function ProjectPreview() {
  const { slug } = useParams();
  const p = projects.find(x => x.slug === slug);

  if (!p) {
    return (
      <div className="wrap not-found">
        <h2>Project not found</h2>
        <Link to="/projects">Back to projects</Link>
      </div>
    );
  }

  return (
    <main className="preview-page">
      <SEO
        title="Project Preview"
        description="Preview of a Hemtak portfolio website."
        path={`/projects/${slug}`}
        noindex={true}
      />

      <div className="preview-toolbar">
        <Link to="/projects" className="btn outline">
          <ArrowLeft size={17} /> All projects
        </Link>

        <div>
          <b>{p.name}</b>
          <small>{p.type}</small>
        </div>

        <a
          className="btn primary"
          href={p.url}
          target="_blank"
          rel="noreferrer"
        >
          Open website <ExternalLink size={16} />
        </a>
      </div>

      <div className="iframe-wrap">
        <iframe
          title={`${p.name} live website preview`}
          src={p.url}
          allow="fullscreen"
          loading="eager"
        />

        <div className="iframe-fallback">
          If the website does not appear, its host may block embedded previews.
          <a href={p.url} target="_blank" rel="noreferrer">
            Open it in a new tab <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </main>
  );
}


export function Contact() {
  return (
    <PageIntro
      label="Get in touch"
      title={<>Let's talk about your <em>next website.</em></>}
      text="Have an idea, a business to grow or an existing website that needs care? Reach out to Hemtak."
      seoTitle="Contact Hemtak"
      seoDescription="Contact Hemtak for business websites, e-commerce stores and custom web development."
      path="/contact"
    >
      <div className="contact-grid">

        <div className="contact-card">
          <MessageCircle />
          <span>WhatsApp</span>
          <h3>+91 95404 56228</h3>
          <p>Message us directly for project enquiries.</p>
          <WhatsApp>Chat on WhatsApp</WhatsApp>

          <span style={{ marginTop: "22px" }}>Call us</span>
          <h3>+91 93106 30569</h3>
          <p>Call us directly for project enquiries.</p>

          <a className="btn outline" href="tel:+919310630569">
            Call now <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="contact-card">
          <Mail />
          <span>Email</span>
          <h3 className="email-text">kapilsingh123789@gmail.com</h3>
          <p>Send us your project details by email.</p>

          <a
            className="btn outline"
            href="mailto:kapilsingh123789@gmail.com"
          >
            Email Hemtak <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="contact-card">
          <MapPin />
          <span>Our location</span>
          <h3>Jagat Farm, Greater Noida</h3>
          <p>Gautam Buddha Nagar, Uttar Pradesh, India</p>

          <a
            className="text-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.google.com/maps/search/?api=1&query=Jagat+Farm+Greater+Noida"
          >
            View on map <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </PageIntro>
  );
}


function PageIntro({
  label,
  title,
  text,
  children,
  seoTitle,
  seoDescription,
  path
}) {
  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={path}
      />

      <main className="inner-page wrap">
        <div className="page-heading">
          <span className="eyebrow">{label}</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>

        {children}
      </main>
    </>
  );
}
