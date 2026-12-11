
import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [dietaryPreferences, setDietaryPreferences] = useState('');
  const [guest, setGuest] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="app-container">
      <div className="form-card">
        <h1>Event Registration</h1>
        <p className="subtitle">Reserve your spot at our event!</p>

        <form onSubmit={handleSubmit}>

         
          <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

         
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          
          <input
            id="number"
            type="number"
            placeholder="How many people?"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            min="1"
            required
          />

          <label htmlFor="dietary">Dietary Preferences</label>
          <input
            id="dietary"
            type="text"
            placeholder="e.g. Vegetarian, vegan..."
            value={dietaryPreferences}
            onChange={(e) => setDietaryPreferences(e.target.value)}
          />

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={guest}
              onChange={(e) => setGuest(e.target.checked)}
            />
            I'm bringing additional guests
          </label>

          <button type="submit">Submit RSVP</button>
        </form>

        {submitted && (
          <div className="confirmation">
            <h2>Registration Confirmed!</h2>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Number of attendees:</strong> {number}</p>
            <p><strong>Dietary preferences:</strong> {dietaryPreferences || "None"}</p>
            <p><strong>Additional guests:</strong> {guest ? "Yes" : "No"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
