// app/components/ForgotPasswordEmail.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import '../styles/signup.css';

export default function ForgotPasswordEmail() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call to send reset code
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For now, just redirect to the code page with email as query param
    router.push(`/forgot-password/code?email=${encodeURIComponent(email)}`);

    setIsLoading(false);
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
            onClick={() => router.back()}
          >
            ← Go Back
          </button>

          <h1 className="signup-title">Forgot Password?</h1>
          <p className="signup-subtitle">No worries, we'll send you reset instructions</p>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <button 
              type="submit" 
              className="continue-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Reset password'}
            </button>
          </form>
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