'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import '../styles/code.css';

export default function ForgotPasswordCode() {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '']);
  const [email] = useState('joyce@jiji.org');

  const handleCodeChange = (index: number, value: string) => {
    // Only allow single character
    if (value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`code-${index + 1}`) as HTMLInputElement;
      if (nextInput) nextInput.focus();
    }
  };

  

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace to move to previous input
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`) as HTMLInputElement;
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length === 4) {
      console.log('Code submitted:', fullCode);
      // Navigate to next page or handle verification
      router.push('/forgot-password/set-password');
    }
  };

 const handleGoBack = () => {
  router.push('/forgot-password');
};

  const handleResendEmail = () => {
    console.log('Resend email to:', email);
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

          <h1 className="signup-title">Reset your password</h1>
          <p className="signup-subtitle">We sent a reset code to {email}</p>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-group">
              <label className="form-label">Enter verification code</label>
              <div className="code-inputs">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="code-input"
                    maxLength={1}
                    inputMode="numeric"
                    placeholder=""
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="continue-btn">
              Continue
            </button>
          </form>

          <div className="resend-link">
            Didn't receive the mail? <button onClick={handleResendEmail} className="resend-btn">Click here</button>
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