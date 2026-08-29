/** @jsxImportSource preact */
import { useState } from 'preact/hooks';

type Msg = { type: 'error' | 'success'; text: string } | null;

/**
 * ContactForm — an INTERACTIVE ISLAND (form validation = an "INP target").
 *
 * Unlike the delegation islands above, this one OWNS its markup and state,
 * because the form is genuinely stateful (validation + feedback). It is the
 * clearest textbook example of an island: an isolated interactive region
 * hydrated on the page while everything around it stays static HTML.
 */
export default function ContactForm() {
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('');
  const [exp, setExp] = useState('');
  const [date, setDate] = useState('');
  const [msg, setMsg] = useState<Msg>(null);

  const submit = () => {
    if (!fname.trim() || !email.trim() || !guests || !exp || !date) {
      setMsg({ type: 'error', text: '⚠ Please fill in all required fields (marked with *).' });
      return;
    }
    setMsg({
      type: 'success',
      text: `✓ Thank you, ${fname}! Your enquiry has been received. We will respond within 24 hours.`,
    });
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
          <input type="tel" placeholder="+94 77 000 0000" />
        </div>
      </div>
      <div class="form-2">
        <div class="form-row">
          <label>Preferred Estate</label>
          <select>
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
        <textarea placeholder="Tell us about your ideal experience, any special requirements, or questions you have..."></textarea>
      </div>
      <button class="btn-gold" style={{ width: '100%', padding: '14px', fontSize: '13px' }} onClick={submit}>
        Submit Booking Enquiry →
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
