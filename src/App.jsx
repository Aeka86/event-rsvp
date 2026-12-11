import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  

const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [number, setNumber] = useState('');
const [dietaryPreferences, setDietaryPreferences] = useState('');
const [guest, setGuest] = useState(false);

const [submitted, setSubmitted] = useState(false);
const handleSubmit = (e) => {
  e.preventDefault()
setSubmitted(true);

}
return ( 

<form onSubmit={handleSubmit}>

<input type='text' 
value={name}
  onChange={(e) => setName(e.target.value)}
required />
<input type='email' 
value={email}
  onChange={(e) => setEmail(e.target.value)}
required />
<input type='number'  
value={number}
  onChange={(e) => setNumber(e.target.value)}
  min="1"
  required
/>
<input type='text' 
value={dietaryPreferences}
  onChange={(e) => setDietaryPreferences(e.target.value)}
/>

<input type='checkbox' 
checked={guest}
  onChange={(e) => setGuest(e.target.checked)}
/>

<button type='submit'>
Submit
</button>

{submitted && (
<div>
Name: {name},
Email: {email}, 
Number of attendees: {number}
Dietary Preferences:{dietaryPreferences || "None"}
Guest:{guest ? "Yes" : "No"}
</div> 
)}

</form>


)
}

export default App
