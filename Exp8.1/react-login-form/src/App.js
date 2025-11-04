import React, { useState } from 'react';
import './App.css';
function App() {
// State variables to hold the form input values
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
// State variables for handling messages and errors
const [error, setError] = useState('');
const [successMessage, setSuccessMessage] = useState('');
/**
Handles the form submission event.
*/
const handleSubmit = (event) => {
// Prevent the default form submission behavior (page reload)
event.preventDefault();
code
Code
// Reset previous messages
setError('');
setSuccessMessage('');

// --- Basic Validation ---
if (!email || !password) {
  setError('Both email and password are required.');
  return; // Stop the function if validation fails
}

// --- Submission Logic ---
// In a real application, you would send this data to a server.
// For this example, we'll just log it to the console.
console.log('Form Submitted:');
console.log('Email:', email);
console.log('Password:', password);

// Provide feedback to the user
setSuccessMessage('Login successful! Check the console for details.');

// Optionally, reset the form fields after successful submission
setEmail('');
setPassword('');
};
return (
<div className="app-container">
<div className="login-form-container">
<form onSubmit={handleSubmit} noValidate>
<h2>Login</h2>
code
Code
{/* Display success or error messages */}
      {error && <div className="message error-message">{error}</div>}
      {successMessage && <div className="message success-message">{successMessage}</div>}

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />
      </div>
      
      <button type="submit">Login</button>
    </form>
  </div>
</div>
);
}
export default App;