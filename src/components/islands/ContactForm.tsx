/** @jsxImportSource preact */
import { useState } from 'preact/hooks';

type Msg = { type: 'error' | 'success'; text: string } | null;

/**
 * ContactForm — an INTERACTIVE ISLAND (form validation = an "INP target").
 *
 * This form now submits data to the specified email using formsubmit.co
 */
export default function ContactForm() {
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [estate, setEstate] = useState('Emerald Heights (Nuwara Eliya)');
  const [guests, setGuests] = useState('');
  const [exp, setExp] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [msg, setMsg] = useState<Msg>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    if (!fname.trim() || !email.trim() || !guests || !exp || !date) {
      setMsg({ type: 'error', text: '⚠ Please fill in all required fields (marked with *).' });
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMsg({ type: 'error', text: '⚠ Please enter a valid email address.' });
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
            Name: `${fname} ${lname}`,
            Email: email,
            Phone: phone || 'Not provided',
            Estate: estate,
            Guests: guests,
            Experience: exp,
            Date: date,
            Message: message || 'No message provided'
        })
      });

      if (response.ok) {
        setMsg({
          type: 'success',
          text: `✓ Thank you, ${fname}! Your enquiry has been received. We will respond within 24 hours.`,
        });
        // Clear form
        setFname('');
        setLname('');
        setEmail('');
        setPhone('');
        setGuests('');
        setExp('');
        setDate('');
        setMessage('');
      } else {
        setMsg({ type: 'error', text: '⚠ There was a problem sending your enquiry. Please try again later.' });
      }
    } catch (error) {
      setMsg({ type: 'error', text: '⚠ Network error. Please check your connection and try again.' });
    }
    setIsSubmitting(false);
  };

  const errStyle = {
    background: 'rgba(200,80,80,0.15)',
    border: '1px solid rgba(200,80,80,0.3)',
    color: '#f4a0a0',
  };
  const okStyle = {
    background: 'rgba(201,168,76,0.15)',
    border: '1px solid rgba(201,168,76,0.3)',
    color: '#C9A84C',
  };

  return (
    <div>
      <div class="form-2">
        <div class="form-row">
          <label>First Name *</label>
          <input type="text" placeholder="Amara" value={fname} onInput={(e) => setFname((e.target as HTMLInputElement).value)} />
        </div>
        <div class="form-row">
          <label>Last Name *</label>
          <input type="text" placeholder="Perera" value={lname} onInput={(e) => setLname((e.target as HTMLInputElement).value)} />
        </div>
      </div>
      <div class="form-2">
        <div class="form-row">
          <label>Email Address *</label>
          <input type="email" placeholder="you@example.com" value={email} onInput={(e) => setEmail((e.target as HTMLInputElement).value)} />
        </div>
        <div class="form-row">
          <label>Phone Number</label>
          <input type="tel" placeholder="+94 77 000 0000" value={phone} onInput={(e) => setPhone((e.target as HTMLInputElement).value)} />
        </div>
      </div>
      <div class="form-2">
        <div class="form-row">
          <label>Preferred Estate</label>
          <select value={estate} onChange={(e) => setEstate((e.target as HTMLSelectElement).value)}>
            <option>Emerald Heights (Nuwara Eliya)</option>
            <option>Ella Valley Estate</option>
            <option>Dambatenne Highlands</option>
            <option>Castlereagh Reserve</option>
          </select>
        </div>
        <div class="form-row">
          <label>Number of Guests *</label>
          <select value={guests} onChange={(e) => setGuests((e.target as HTMLSelectElement).value)}>
            <option value="">Select</option>
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3–4 Guests</option>
            <option>5+ Guests</option>
          </select>
        </div>
      </div>
      <div class="form-2">
        <div class="form-row">
          <label>Select Experience *</label>
          <select value={exp} onChange={(e) => setExp((e.target as HTMLSelectElement).value)}>
            <option value="">Select</option>
            <option>Factory Masterclass</option>
            <option>Tea Tasting</option>
            <option>Estate Walk &amp; Plucking</option>
            <option>Sommelier Masterclass</option>
            <option>Photography Trail</option>
            <option>Planter's Bungalow (Overnight)</option>
          </select>
        </div>
        <div class="form-row">
          <label>Preferred Travel Date *</label>
          <input type="date" value={date} onChange={(e) => setDate((e.target as HTMLInputElement).value)} />
        </div>
      </div>
      <div class="form-row">
        <label>Your Message</label>
        <textarea placeholder="Tell us about your ideal experience, any special requirements, or questions you have..." value={message} onInput={(e) => setMessage((e.target as HTMLTextAreaElement).value)}></textarea>
      </div>
      <button class="btn-gold" style={{ width: '100%', padding: '14px', fontSize: '13px', opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }} onClick={submit} disabled={isSubmitting}>
        {isSubmitting ? 'Sending Enquiry...' : 'Submit Booking Enquiry →'}
      </button>
      {msg && (
        <div
          style={{
            display: 'block',
            marginTop: '14px',
            padding: '12px 16px',
            borderRadius: '2px',
            fontSize: '13px',
            ...(msg.type === 'error' ? errStyle : okStyle),
          }}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
