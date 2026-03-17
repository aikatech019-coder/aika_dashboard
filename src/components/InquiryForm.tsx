'use client';

import { useState, FormEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
};

export default function InquiryForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      setStatusMessage('Thank you! We\'ll get back to you soon.');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err instanceof Error ? err.message : 'Something went wrong');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="inquiry-section section-padding" id="inquiries">
      <div className="container">
        <div className="inquiry-header">
          <h2 className="heading-font">Get in Touch</h2>
          <p>Have a question or looking for something special? We&apos;d love to hear from you.</p>
        </div>

        <form className="inquiry-form glass-card" style={{ padding: '40px' }} onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div className="form-group">
              <label htmlFor="interest">Product Interest</label>
              <select
                id="interest"
                name="interest"
                value={form.interest}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                <option value="dresses">Dresses & Gowns</option>
                <option value="tops">Tops & Blouses</option>
                <option value="outerwear">Outerwear</option>
                <option value="accessories">Accessories</option>
                <option value="custom">Custom / Bespoke</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us what you're looking for…"
              rows={5}
              required
            />
          </div>

          <button type="submit" className="form-submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending…' : 'Send Inquiry'}
          </button>

          {(status === 'success' || status === 'error') && (
            <div className={`form-toast ${status}`}>
              {statusMessage}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
