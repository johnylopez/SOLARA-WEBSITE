import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    interest: 'commercial',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = "First name is required.";
    if (!formData.lastName.trim()) tempErrors.lastName = "Last name is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid.";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div style={{
        background: 'rgba(96, 236, 217, 0.1)',
        border: '1px solid var(--accent)',
        borderRadius: '24px',
        padding: '3rem 2rem',
        textAlign: 'center',
        color: 'var(--white)',
        maxWidth: '600px',
        margin: '0 auto'
      }} className="fade-in-section is-visible">
        <svg viewBox="0 0 24 24" width="48" height="48" style={{ stroke: 'var(--accent)', strokeWidth: 2, fill: 'none', marginBottom: '1.5rem' }}>
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M8 12l3 3 5-5"></path>
        </svg>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--white)' }}>Thank you, {formData.firstName}!</h3>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', margin: 0 }}>
          Your inquiry has been received. One of our Solar Engineers will contact you within 24 hours to schedule a feasibility evaluation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{
      maxWidth: '650px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    }} className="contact-form">
      
      {/* Name row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-row-mobile">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
            First Name <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input 
            type="text" 
            name="firstName" 
            value={formData.firstName}
            onChange={handleChange}
            style={{
              padding: '1rem 1.5rem',
              borderRadius: '50px',
              border: errors.firstName ? '1.5px solid #FF5252' : '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: 'inherit',
              outline: 'none',
              fontSize: '1rem',
              transition: 'var(--transition-fast)'
            }}
            placeholder="John"
          />
          {errors.firstName && <span style={{ fontSize: '0.8rem', color: '#FF5252' }}>{errors.firstName}</span>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
            Last Name <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input 
            type="text" 
            name="lastName" 
            value={formData.lastName}
            onChange={handleChange}
            style={{
              padding: '1rem 1.5rem',
              borderRadius: '50px',
              border: errors.lastName ? '1.5px solid #FF5252' : '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: 'inherit',
              outline: 'none',
              fontSize: '1rem',
              transition: 'var(--transition-fast)'
            }}
            placeholder="Doe"
          />
          {errors.lastName && <span style={{ fontSize: '0.8rem', color: '#FF5252' }}>{errors.lastName}</span>}
        </div>
      </div>

      {/* Email & Company */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }} className="form-row-mobile">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
            Email Address <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            style={{
              padding: '1rem 1.5rem',
              borderRadius: '50px',
              border: errors.email ? '1.5px solid #FF5252' : '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: 'inherit',
              outline: 'none',
              fontSize: '1rem',
              transition: 'var(--transition-fast)'
            }}
            placeholder="john@example.com"
          />
          {errors.email && <span style={{ fontSize: '0.8rem', color: '#FF5252' }}>{errors.email}</span>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
            Company
          </label>
          <input 
            type="text" 
            name="company" 
            value={formData.company}
            onChange={handleChange}
            style={{
              padding: '1rem 1.5rem',
              borderRadius: '50px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: 'inherit',
              outline: 'none',
              fontSize: '1rem',
              transition: 'var(--transition-fast)'
            }}
            placeholder="Acme Arch Group"
          />
        </div>
      </div>

      {/* Area of Interest */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
          Area of Interest
        </label>
        <select 
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          style={{
            padding: '1rem 1.5rem',
            borderRadius: '50px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'var(--darkAccent)',
            color: 'var(--white)',
            outline: 'none',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'var(--transition-fast)'
          }}
        >
          <option value="commercial">Commercial Curtain Wall Integration</option>
          <option value="shading">Adaptive Solar Shading (Residential / Commercial)</option>
          <option value="simulation">Solar Potential Feasibility Modeling</option>
          <option value="press">Press / Careers / General Inquiry</option>
        </select>
      </div>

      {/* Message */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'inherit', fontWeight: 'bold' }}>
          Message <span style={{ color: 'var(--accent)' }}>*</span>
        </label>
        <textarea 
          name="message" 
          rows="5"
          value={formData.message}
          onChange={handleChange}
          style={{
            padding: '1.25rem 1.5rem',
            borderRadius: '24px',
            border: errors.message ? '1.5px solid #FF5252' : '1px solid rgba(255,255,255,0.2)',
            background: 'transparent',
            color: 'inherit',
            outline: 'none',
            fontSize: '1rem',
            resize: 'vertical',
            fontFamily: 'inherit',
            transition: 'var(--transition-fast)'
          }}
          placeholder="Tell us about your building envelope requirements..."
        />
        {errors.message && <span style={{ fontSize: '0.8rem', color: '#FF5252' }}>{errors.message}</span>}
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        className="btn-primary" 
        style={{ alignSelf: 'flex-start', marginTop: '1rem' }}
      >
        Submit Inquiry
      </button>

      <style dangerouslySetInnerHTML={{__html: `
        .contact-form input:focus, .contact-form textarea:focus, .contact-form select:focus {
          border-color: var(--accent) !important;
          box-shadow: 0 0 10px rgba(96, 236, 217, 0.2);
        }
        @media (max-width: 600px) {
          .form-row-mobile {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}} />

    </form>
  );
}
