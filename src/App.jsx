import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { About, Services, Projects, ProjectPreview, Contact } from './pages/Pages';
function ScrollTop(){const {pathname}=useLocation();React.useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
export default function App(){return <><ScrollTop/><Routes><Route path="/projects/:slug" element={<ProjectPreview/>}/><Route path="*" element={<Layout><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/projects" element={<Projects/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<main className="wrap not-found"><h1>Page not found</h1><a href="/">Return home</a></main>}/></Routes></Layout>}/></Routes></>}
