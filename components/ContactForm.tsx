import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../data';

const ContactForm: React.FC = () => {
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const from = contact.trim();
    const body = message.trim();

    if (!from || !body) {
      setNote('Add your email or Telegram, then write the note.');
      return;
    }

    const looksLikeEmail = from.includes('@') && from.includes('.');
    if (looksLikeEmail) {
      const href = `mailto:tequamzgold@gmail.com?subject=${encodeURIComponent(
        `Portfolio note from ${from}`
      )}&body=${encodeURIComponent(`${body}\n\nFrom: ${from}`)}`;
      window.location.href = href;
      setNote('Your email app should open with the note ready to send.');
      return;
    }

    const telegramText = encodeURIComponent(`${body}\n\nFrom: ${from}`);
    window.open(`https://t.me/T_zgold?text=${telegramText}`, '_blank', 'noopener,noreferrer');
    setNote('Telegram should open with your note ready to send.');
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2 className="display contact-title paper-ink">Let&apos;s talk about your next big idea</h2>
      <p>Drop me a text here and I&apos;ll get back to you.</p>
      <label className="sr-only" htmlFor="contact-from">
        Your email or Telegram username
      </label>
      <input
        id="contact-from"
        type="text"
        value={contact}
        onChange={(event) => setContact(event.target.value)}
        placeholder="Your email or @telegram username"
        autoComplete="email"
      />
      <label className="sr-only" htmlFor="contact-message">
        Write your message
      </label>
      <textarea
        id="contact-message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Write your message..."
        rows={6}
      />
      <button type="submit">Send Message</button>
      {note && <p className="contact-note">{note}</p>}
      <div className="contact-links">
        <a href={SOCIAL_LINKS.email}>Email</a>
        <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </form>
  );
};

export default ContactForm;
