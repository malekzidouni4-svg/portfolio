import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Copy, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

interface SavedInquiry {
  name: string;
  email: string;
  message: string;
  sentAt: string;
}

const STORAGE_KEY = 'zidouni_portfolio_inquiries';

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill out your name, email address, and project brief.');
      return;
    }

    setError(null);

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
        sentAt: new Date().toISOString(),
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 10)));
    } catch {
      // Ignore storage quota/privacy errors
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-md bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-5 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h2
              id="contact-modal-title"
              className="font-headline text-xl font-semibold text-on-surface"
            >
              Start a Project
            </h2>
            <p className="font-body text-xs text-on-surface-variant">
              Send your brief and timeline directly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sender-name"
              className="font-body text-xs font-medium text-on-surface-variant"
            >
              Your Name
            </label>
            <input
              id="sender-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Karim Benali"
              className="rounded-xl bg-surface-container-low border border-outline-variant text-on-surface placeholder:text-outline font-body text-sm px-3.5 py-2.5 focus:border-primary focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sender-email"
              className="font-body text-xs font-medium text-on-surface-variant"
            >
              Email Address
            </label>
            <input
              id="sender-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="karim@studio.dz"
              className="rounded-xl bg-surface-container-low border border-outline-variant text-on-surface placeholder:text-outline font-body text-sm px-3.5 py-2.5 focus:border-primary focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sender-message"
              className="font-body text-xs font-medium text-on-surface-variant"
            >
              Project Brief
            </label>
            <textarea
              id="sender-message"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Tell me about your timeline and goals..."
              className="rounded-xl bg-surface-container-low border border-outline-variant text-on-surface placeholder:text-outline font-body text-sm px-3.5 py-2.5 focus:border-primary focus:outline-none transition-colors resize-none"
            />
          </div>

          {error && (
            <p role="alert" className="font-body text-xs text-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Inquiry</span>
          </button>
        </form>

        {submitted && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl bg-available/10 border border-available/30 px-3.5 py-2.5 text-available font-body text-xs"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Message prepared! Zine-eddine will reply shortly.</span>
          </div>
        )}

        <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
          <span className="font-label text-xs text-on-surface-variant truncate">
            {PROFILE.email}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-body text-xs hover:border-primary transition-colors cursor-pointer shrink-0"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
