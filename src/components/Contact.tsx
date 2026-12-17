import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function validateFields(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? '';

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = PORTFOLIO_PROFILE.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateFields(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }

    if (submitState === 'success' || submitState === 'error') {
      setSubmitState('idle');
      setStatusMessage('');
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitState === 'submitting') {
      return;
    }

    setTouched({ name: true, email: true, message: true });
    const validationErrors = validateFields(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('error');
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    if (!formspreeEndpoint) {
      setSubmitState('error');
      setStatusMessage(
        `Contact form endpoint is not configured yet (set VITE_FORMSPREE_ENDPOINT). You can email me directly at ${PORTFOLIO_PROFILE.email}.`
      );
      return;
    }

    setSubmitState('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        let serverError = 'Unable to send your message right now. Please try again later.';
        try {
          const data = (await response.json()) as {
            errors?: Array<{ message?: string }>;
            error?: string;
          };
          if (data.errors && data.errors.length > 0 && data.errors[0].message) {
            serverError = data.errors[0].message;
          } else if (data.error) {
            serverError = data.error;
          }
        } catch {
          // Keep default error message when body is not JSON
        }
        setSubmitState('error');
        setStatusMessage(serverError);
        return;
      }

      setSubmitState('success');
      setStatusMessage('Thank you. Your message has been sent successfully.');
      setValues({ name: '', email: '', message: '' });
      setErrors({});
      setTouched({ name: false, email: false, message: false });
    } catch {
      setSubmitState('error');
      setStatusMessage(
        `Network error while sending message. Please try again or write directly to ${PORTFOLIO_PROFILE.email}.`
      );
    }
  };

  return (
    <section id="contact" className="portfolio-section" aria-labelledby="contact-heading">
      <div className="container">
        <HairlineRule />

        <div className="section-band-content">
          <div className="section-header">
            <div className="section-meta">
              <span className="section-index">05</span>
              <span className="section-divider-tick" aria-hidden="true">/</span>
              <span>Get in Touch</span>
            </div>
            <div>
              <h2 id="contact-heading" className="section-title">
                Contact
              </h2>
              <p className="section-lead">
                Open to conversations about AI/ML, software engineering projects, and technical collaboration.
              </p>
            </div>
          </div>

          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-details-panel">
              <p className="contact-intro">
                Send a message using the form or reach out directly through email, GitHub, or LinkedIn.
              </p>

              <motion.dl
                className="contact-info-list"
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.div className="contact-info-row" variants={rowVariants}>
                  <dt className="contact-info-label">Email</dt>
                  <dd className="contact-info-value-wrap">
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="contact-info-link"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`copy-email-btn${copiedEmail ? ' is-copied' : ''}`}
                      aria-label={
                        copiedEmail
                          ? 'Email address copied to clipboard'
                          : 'Copy email address to clipboard'
                      }
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedEmail ? (
                          <motion.span
                            key="copied"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.14 }}
                          >
                            <Check size={14} strokeWidth={2} aria-hidden="true" />
                            <span>Copied</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.14 }}
                          >
                            <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                            <span>Copy Email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </dd>
                </motion.div>

                <motion.div className="contact-info-row" variants={rowVariants}>
                  <dt className="contact-info-label">GitHub</dt>
                  <dd className="contact-info-value-wrap">
                    <a
                      href={PORTFOLIO_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-link"
                      aria-label="Open Kishan Thamban's GitHub profile in a new tab"
                    >
                      <span>github.com/kishan-thamban</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </dd>
                </motion.div>

                <motion.div className="contact-info-row" variants={rowVariants}>
                  <dt className="contact-info-label">LinkedIn</dt>
                  <dd className="contact-info-value-wrap">
                    <a
                      href={PORTFOLIO_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-link"
                      aria-label="Open Kishan Thamban's LinkedIn profile in a new tab"
                    >
                      <span>linkedin.com/in/kishan-thamban</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </dd>
                </motion.div>

                <motion.div className="contact-info-row" variants={rowVariants}>
                  <dt className="contact-info-label">Location</dt>
                  <dd className="contact-info-value-wrap">
                    <span className="contact-info-static">{PORTFOLIO_PROFILE.location}</span>
                  </dd>
                </motion.div>
              </motion.dl>

              <div className="sr-only" role="status" aria-live="polite">
                {copiedEmail ? `Copied ${PORTFOLIO_PROFILE.email} to clipboard.` : ''}
              </div>
            </div>

            <div className="contact-form-panel">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="form-input"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    onBlur={() => handleFieldBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    disabled={submitState === 'submitting'}
                    required
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="form-error-text" role="alert">
                      <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleFieldBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    disabled={submitState === 'submitting'}
                    required
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="form-error-text" role="alert">
                      <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about what you are building or how we can connect..."
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    disabled={submitState === 'submitting'}
                    required
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="form-error-text" role="alert">
                      <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {submitState === 'success' && statusMessage && (
                    <motion.div
                      key="success-banner"
                      className="form-status-banner is-success"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}

                  {submitState === 'error' && statusMessage && (
                    <motion.div
                      key="error-banner"
                      className="form-status-banner is-error"
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <AlertCircle size={17} strokeWidth={2} aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitState === 'submitting'}
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 size={16} strokeWidth={2} className="spin-icon" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={15} strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <span className="form-helper-note">
                    All fields required
                  </span>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
