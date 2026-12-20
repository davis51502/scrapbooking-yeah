import { useState } from 'react';
import { CheckIcon } from './Icons';
import './ContactForm.css';

// Web3Forms delivers submissions by email. This key is meant to be public
// (it can only send to the address it was created for).
const WEB3FORMS_KEY = '40b17770-8349-4561-aee6-4f9a8ffc5084';

// Errors show only after someone has left a field (CSS :user-invalid). This
// keeps screen readers in step: the error is linked to the field only while
// it is actually showing.
function syncValidity(field) {
  const invalid = !field.validity.valid;
  field.setAttribute('aria-invalid', String(invalid));
  if (invalid) field.setAttribute('aria-describedby', field.dataset.error);
  else field.removeAttribute('aria-describedby');
}

const onFieldBlur = (e) => {
  if (e.target.matches('[data-error]')) syncValidity(e.target);
};
const onFieldInput = (e) => {
  if (e.target.getAttribute('aria-invalid') === 'true') syncValidity(e.target);
};
const onFieldInvalid = (e) => syncValidity(e.target);

function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: WEB3FORMS_KEY }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Send failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-card stitched form-success" role="status">
        <span className="form-success__icon"><CheckIcon /></span>
        <h1>Success!</h1>
        <p>Message sent successfully!</p>
        <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="form-card stitched contact-form"
      onSubmit={onSubmit}
      onBlur={onFieldBlur}
      onInput={onFieldInput}
      onInvalidCapture={onFieldInvalid}
      aria-labelledby="form-title"
    >
      <h1 id="form-title">Contact Form</h1>

      <div className="field">
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your name"
          autoComplete="name"
          required
          data-error="name-error"
        />
        <p id="name-error" className="field__error">Please enter your name.</p>
      </div>

      <div className="field">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          required
          data-error="email-error"
        />
        <p id="email-error" className="field__error">
          Please enter an email address in the format you@example.com.
        </p>
      </div>

      <div className="field">
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Type your message here"
          required
          data-error="message-error"
        />
        <p id="message-error" className="field__error">Please type a message.</p>
      </div>

      {/* Spam trap: hidden from people, bots tend to tick it. */}
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} aria-hidden="true" />

      {status === 'error' && (
        <p className="form-error" role="alert">
          Sorry, your message didn't go through. Please try again.
        </p>
      )}

      <button type="submit" className="btn btn--primary contact-form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}

export default ContactForm;
