import { useState } from 'react';
import { CheckIcon, DownloadIcon, MailIcon, PhoneIcon, PinIcon } from '../components/Icons';
import { contact, orderFormUrl } from '../content';
import './Contact.css';

// Web3Forms delivers submissions to Brooke's inbox. This key is meant to be
// public (it can only send to the address it was created for).
const WEB3FORMS_KEY = '40b17770-8349-4561-aee6-4f9a8ffc5084';

// Errors show only after someone has left a field (CSS :user-invalid). This
// keeps screen readers in step: the error is linked to the field only while
// it is actually showing.
function syncValidity(field) {
  const hint = field.dataset.hint;
  const error = field.dataset.error;
  const invalid = !field.validity.valid;
  field.setAttribute('aria-invalid', String(invalid));
  const ids = [hint, invalid ? error : null].filter(Boolean).join(' ');
  if (ids) field.setAttribute('aria-describedby', ids);
  else field.removeAttribute('aria-describedby');
}

const onFieldBlur = (e) => {
  if (e.target.matches('[data-error]')) syncValidity(e.target);
};
const onFieldInput = (e) => {
  if (e.target.getAttribute('aria-invalid') === 'true') syncValidity(e.target);
};
const onFieldInvalid = (e) => syncValidity(e.target);

function Contact() {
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
        body: JSON.stringify({
          ...data,
          access_key: WEB3FORMS_KEY,
          subject: 'New message from scrapbookimpressions.org',
          from_name: 'Scrapbook Impressions website',
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Send failed');
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let's talk about your album</h1>
          <p>
            Have a question about foil colors, emblems or an order? Send a message and Brooke will get back
            to you soon.
          </p>
        </div>
      </header>

      <section className="section section--tight-top">
        <div className="container contact">
          <aside className="contact-info" aria-labelledby="direct-title">
            <h2 id="direct-title">Reach Brooke directly</h2>
            <ul className="contact-list">
              <li>
                <span className="contact-list__icon"><PhoneIcon /></span>
                <span>
                  <span className="contact-list__label">Call or text</span>
                  <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                </span>
              </li>
              <li>
                <span className="contact-list__icon"><MailIcon /></span>
                <span>
                  <span className="contact-list__label">Email</span>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </span>
              </li>
              <li>
                <span className="contact-list__icon"><PinIcon /></span>
                <span>
                  <span className="contact-list__label">Located in</span>
                  {contact.location}
                </span>
              </li>
            </ul>
            <div className="contact-info__order">
              <p>Ready to order? Fill out the work order form and include it with your album.</p>
              <a href={orderFormUrl} className="btn btn--outline" target="_blank" rel="noreferrer">
                <DownloadIcon /> Order form (PDF)
              </a>
            </div>
          </aside>

          <div className="contact-card">
            {status === 'sent' ? (
              <div className="form-success" role="status">
                <span className="form-success__icon"><CheckIcon /></span>
                <h2>Thank you!</h2>
                <p>Your message is on its way. Brooke will reply as soon as she can.</p>
                <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={onSubmit}
                onBlur={onFieldBlur}
                onInput={onFieldInput}
                onInvalidCapture={onFieldInvalid}
                aria-labelledby="form-title"
              >
                <h2 id="form-title">Send a message</h2>
                <p className="form-note">All fields are required unless marked optional.</p>

                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    data-error="name-error"
                  />
                  <p id="name-error" className="field__error">Please enter your name.</p>
                </div>

                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <span id="email-hint" className="field__hint">So Brooke can write back, for example you@example.com</span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-describedby="email-hint"
                    data-hint="email-hint"
                    data-error="email-error"
                  />
                  <p id="email-error" className="field__error">
                    Please enter an email address in the format you@example.com.
                  </p>
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone <span className="field__optional">(optional)</span></label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" />
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    required
                    data-error="message-error"
                  />
                  <p id="message-error" className="field__error">Please write a short message.</p>
                </div>

                {/* Spam trap: hidden from people, bots tend to tick it. */}
                <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} aria-hidden="true" />

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    Sorry, your message didn't go through. Please try again, or email{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                  </p>
                )}

                <button type="submit" className="btn btn--primary contact-form__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
