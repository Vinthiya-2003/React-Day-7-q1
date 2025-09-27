import React, { useState } from 'react';

export default function NameForm() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a name.');
      return;
    }
    setSubmittedName(trimmed);
    setName('');
    setError('');
  };

  return (
    <div className="name-form">
      <form onSubmit={handleSubmit} aria-describedby="nameHelp">
        <label htmlFor="nameInput">Enter your name:</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <input
            id="nameInput"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name..."
            aria-label="Name"
            aria-invalid={!!error}
          />
          <button type="submit">Submit</button>
        </div>
        <div id="nameHelp" role="status" style={{ color: 'crimson', minHeight: 18 }}>
          {error}
        </div>
      </form>

      {/* result area — aria-live so screen readers announce updates */}
      <div className="result" aria-live="polite" style={{ marginTop: 16 }}>
        {submittedName ? (
          <>
            <h3>Hello, {submittedName}!</h3>
            <p>Your name: <strong>{submittedName}</strong></p>
          </>
        ) : (
          <p>No name submitted yet.</p>
        )}
      </div>
    </div>
  );
}
