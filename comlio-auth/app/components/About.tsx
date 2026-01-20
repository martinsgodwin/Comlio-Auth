'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import '../styles/about.css';

export default function About() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    companyType: '',
    companyName: '',
  });

  const companyTypes = [
    'University',
    'Software & Design agency',
    'Law Firm',
    'eCommerce Business',
    'Education & Training',
  ];

  const handleSelectCompanyType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      companyType: type
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('About form submitted:', formData);
    router.push('/code');
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <div className="signup-container">
      <div className="signup-logo">
        <Image
          src="/Vector.png"
          alt="Comlio logo"
          width={100}
          height={40}
          priority
        />
      </div>

      <div className="signup-content">
        <div className="signup-form-wrapper">
          <button 
            className="go-back-btn"
            onClick={handleGoBack}
          >
            ← Go Back
          </button>

          <h1 className="signup-title">Tell us about your Company</h1>
          <p className="signup-subtitle">We define your workspace to fit into your kind of niche and provide defined solution.</p>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-group">
              <label className="form-label">What kind of company are you?</label>
              <div className="company-type-buttons">
                {companyTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`company-type-btn ${formData.companyType === type ? 'active' : ''}`}
                    onClick={() => handleSelectCompanyType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="companyName" className="form-label">Company's Name</label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Tolani Babas"
                required
              />
            </div>

            <button type="submit" className="continue-btn">
              Let's get to work!
            </button>
          </form>
        </div>

        <Image
          src="/Frame 1171280461.png"
          alt="Most organized tool for your business"
          width={420}
          height={504}
          priority
          className="banner-image"
        />
      </div>
    </div>
  );
}
