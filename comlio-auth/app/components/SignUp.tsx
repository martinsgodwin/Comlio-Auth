'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import '../styles/signup.css';

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [agreed, setAgreed] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    router.push('/about');
  };

  const handleTogglePassword = (inputId: string) => {
    const input = document.getElementById(inputId) as HTMLInputElement;
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password';
    }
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
          <h1 className="signup-title">Get Started Now</h1>
          <p className="signup-subtitle">Enter your credentials to get access</p>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <div className="password-label-wrapper">
                <label htmlFor="password" className="form-label">Password</label>
                <a href="/forgot-password" className="forgot-password">Forgot Password?</a>
              </div>
              <div className="password-input-wrapper">
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  minLength={8}
                  placeholder="min 8 characters"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => handleTogglePassword('password')}
                  aria-label="Toggle password visibility"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
              </div>
            </div>

            <div className="form-checkbox">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="checkbox-input"
                required
              />
              <label htmlFor="terms" className="checkbox-label">
                I agree to the Terms & Privacy
              </label>
            </div>

            <button type="submit" className="continue-btn">
              Continue
            </button>
          </form>

          <div className="signin-link">
            Have an account? <a href="/sign-in">Sign In</a>
          </div>
        </div>

        <Image
          src="/Frame 1171280461.png"
          alt="Most efficient tool for your business"
          width={420}
          height={504}
          priority
          className="banner-image"
        />
      </div>
    </div>
  );
}
