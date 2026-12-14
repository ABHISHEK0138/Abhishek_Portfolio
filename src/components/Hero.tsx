
'use client';

import { useEffect, useRef } from 'react';
import FlowCanvas from './FlowCanvas';

export default function Hero() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursor.current) {
        cursor.current.style.left = `${e.clientX}px`;
        cursor.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', move);

    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <section id="home" className="hero-section">

      {/* Background effects */}
      <div ref={cursor} className="cursor-glow" />
      <div className="hero-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      {/* Main Hero Layout */}
      <div className="container hero-layout">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="eyebrow">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES & SALESFORCE/FULL STACK PROJECTS
          </div>

          <p className="hero-kicker">HELLO, I'M</p>

          <h1>
            <span className="text-shimmer">
              Abhishek
            </span>
          </h1>

          <div className="hero-role">
            <span />
            SALESFORCE ADMINISTRATOR/DEVELOPER
            <b>·</b>
            FULL STACK DEVELOPER
          </div>

          <p className="hero-copy">
            I turn business requirements into reliable Software
            solutions — With Salesforce and custom development with full-stack engineering.
          </p>

          <div className="hero-tags">
            <span>Apex & SOQL</span>
            <span>Lightning Web Components</span>
            <span>Flow Automation</span>
            <span>CRM Migration</span>
            <span>Full Stack Web Applications</span>
          </div>

          <div className="hero-cta">
            <a className="button button-primary" href="#contact">
              Let's work together <span>↗</span>
            </a>

            <a className="button button-ghost" href="#projects">
              Explore my work <span>↓</span>
            </a>
          </div>

          <div className="hero-social">
            <a href="mailto:abhishek.vmt9731@gmail.com">
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/abhishek-b5a1a026a"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/ABHISHEK0138"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

        </div>

        {/* RIGHT CONTENT - FLOW CANVAS */}
        <div className="hero-flow">
          <FlowCanvas />
        </div>

      </div>

      <div className="hero-scroll">
        SCROLL TO EXPLORE <span />
      </div>

    </section>
  );
}
