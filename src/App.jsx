import React, { useEffect } from 'react'
import './App.css'
import './index.css'
import { Article, Brand, CTA, Feature, Navbar } from './components/index'
import { Blog, Features, Footer, Header, Possibility, WhatGPT3 } from './containers/index'
import AOS from 'aos';
import 'aos/dist/aos.css';

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 50,
      mirror: false,
    });

    // 🔧 Refresh after full page load
    window.addEventListener("load", () => {
      AOS.refresh();
    });

    return () => {
      window.removeEventListener("load", AOS.refresh);
    };
  }, []);

  return (
    <div className='App'>
      <div className='bg__gradient'>
        <Navbar />
        <Header />
      </div>
      <Brand />
      <WhatGPT3 />
      <Features />
      <Possibility />
      <CTA />
      <Blog />
      <Footer />
    </div>
  )
}

export default App