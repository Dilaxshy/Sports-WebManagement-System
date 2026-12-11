import React from 'react';
import { go } from '../../constants/data';
import Logo from '../../components/Logo';
import Button from '../../components/Button';

export default function ResetPassword() {
  return (
    <div className="auth-page">
      <div className="auth-photo">
        <Logo white />
        <h1>Create a New Password</h1>
        <p>Your new password must be at least 8 characters.</p>
      </div>
      <form className="auth-form panel" onSubmit={(e) => { e.preventDefault(); go('/login'); }}>
        <h1>Reset Password</h1>
        <label>Verification Code<input pattern="[0-9]{6}" required placeholder="000000" /></label>
        <label>New Password<input type="password" minLength={8} required /></label>
        <label>Confirm Password<input type="password" required minLength={8} /></label>
        <Button type="submit">Reset Password</Button>
        <p><a href="#/login">Back to Login</a></p>
      </form>
    </div>
  );
}
