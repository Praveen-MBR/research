/** @jsxImportSource preact */
import { useState } from 'preact/hooks';

type Msg = { type: 'error' | 'success'; text: string } | null;

export default function HomeInquiryBar() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [guests, setGuests] = useState('');
  const [date, setDate] = useState('');
  const [msg, setMsg] = useState<Msg>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    if (!name || !phone || !experience || !guests || !date || experience === 'Select Experience' || guests === 'Guests') {
      setMsg({ type: 'error', text: '⚠ Please fill in all fields.' });
      return;
    }

    setIsSubmitting(true);
    setMsg(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/praveenmanujaya5@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Form: 'Home Page Quick Inquiry',
          Name: name,
          Phone: phone,
          Experience: experience,
          Guests: guests,
          Date: date,
        })
      });

      if (response.ok) {
        setMsg({
          type: 'success',
          text: `✓ Thank you ${name}! Availability checked. We will contact you soon.`,
        });
        setName('');
        setPhone('');
        setExperience('');
        setGuests('');
        setDate('');
      } else {
        setMsg({ type: 'error', text: '⚠ There was a problem. Please try again.' });
      }
    } catch (error) {
      setMsg({ type: 'error', text: '⚠ Network error. Please try again.' });
    }
    setIsSubmitting(false);
  };

  const errStyle = {
    color: '#d9534f',
    fontSize: '13px',
    marginLeft: '12px',
    fontWeight: 'bold'
  };
  const okStyle = {
    color: '#C9A84C',
    fontSize: '13px',
    marginLeft: '12px',
    fontWeight: 'bold'
  };

  return (
    <div class="inquiry-bar">
      <span class="inquiry-label">Start Your Journey:</span>
      <input type="text" placeholder="Your Name" value={name} onInput={(e) => setName((e.target as HTMLInputElement).value)} />
      <input type="tel" placeholder="Phone Number" value={phone} onInput={(e) => setPhone((e.target as HTMLInputElement).value)} />
      <select value={experience} onChange={(e) => setExperience((e.target as HTMLSelectElement).value)}>
        <option value="">Select Experience</option>
        <option>Factory Tour</option>
        <option>Tea Tasting</option>
        <option>Masterclass</option>
        <option>Bungalow Stay</option>
      </select>
      <select value={guests} onChange={(e) => setGuests((e.target as HTMLSelectElement).value)}>
        <option value="">Guests</option>
        <option>1 Guest</option>
        <option>2 Guests</option>
        <option>3 Guests</option>
        <option>4+ Guests</option>
      </select>
      <input type="date" value={date} onChange={(e) => setDate((e.target as HTMLInputElement).value)} />
      
      <button 
        class="btn-gold" 
        style={{ padding: '10px 22px', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }} 
        onClick={submit} 
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Checking...' : 'Check Availability'}
      </button>

      {msg && (
        <span style={msg.type === 'error' ? errStyle : okStyle}>
          {msg.text}
        </span>
      )}
      
      {!msg && (
        <span class="perf-badge" style={{ marginLeft: '8px' }}>🔬 INP Target — Interactive island</span>
      )}
    </div>
  );
}
