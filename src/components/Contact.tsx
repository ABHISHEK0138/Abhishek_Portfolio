
'use client';

import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const { ref } = useReveal();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');

    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      if (!r.ok) throw new Error();

      setStatus('success');

      setForm({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={ref} className="reveal">

          <p className="section-label">07 / CONTACT</p>

          <div className="contact-heading">
            <h2 className="section-title">
              Have a Software<br />
              <span className="gradient-text">
                challenge to solve?
              </span>
            </h2>

            <p>
              Whether you need help with Software Solutions,
              Salesforce administration/Development, automation,
              or custom development, let's talk about what you're building.
            </p>
          </div>

          <div className="contact-grid">

            <div className="contact-info">

              <a href="mailto:abhishek.vmt9731@gmail.com">
                <small>EMAIL</small>
                <b>abhishek.vmt9731@gmail.com ↗</b>
              </a>

              <a href="tel:+919731934992">
                <small>PHONE</small>
                <b>+91 97319 34992 ↗</b>
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-b5a1a026a"
                target="_blank"
                rel="noreferrer"
              >
                <small>LINKEDIN</small>
                <b>Connect professionally ↗</b>
              </a>

              <a
                href="https://github.com/ABHISHEK0138"
                target="_blank"
                rel="noreferrer"
              >
                <small>GITHUB</small>
                <b>Explore my code ↗</b>
              </a>

              <div className="contact-location">
                ⌖ &nbsp; Bengaluru, India
              </div>

            </div>

            <form className="contact-form" onSubmit={submit}>

              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={e =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="How should I address you?"
                />
              </label>

              <label>
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={e =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@company.com"
                />
              </label>

              <label>
                Phone number (Optional)
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="+91 98765 43210"
                  maxLength={20}
                />
              </label>

              <label>
                How can I help?
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your Salesforce or development requirements..."
                />
              </label>

              <button
                className="button button-primary"
                disabled={status === 'loading'}
              >
                {status === 'loading'
                  ? 'Sending…'
                  : 'Send message ↗'}
              </button>

              {status === 'success' && (
                <p className="form-success">
                  Thanks! Your message has been submitted.
                </p>
              )}

              {status === 'error' && (
                <p className="form-error">
                  Unable to send right now. Please email me directly.
                </p>
              )}

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
