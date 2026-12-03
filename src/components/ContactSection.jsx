import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ScrambleText from './ScrambleText';
import Magnetic from './Magnetic';

const CONTACT_INFO = {
    email: 'hariprasad211222@gmail.com',
    github: 'https://github.com/hariprasad211222',
    githubLabel: 'github.com/hariprasad211222',
    linkedin:
        'https://www.linkedin.com/in/hari-prasad-s-069719340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    linkedinLabel: 'linkedin.com/in/hari-prasad-s',
    phone: '+91 9342218260',
    phoneHref: 'tel:+919342218260',
    location: 'Pandalkudi, Tamil Nadu, India',
};

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.5 17.5V10.5H6V17.5H8.5M7.25 9.35C8.08 9.35 8.75 8.68 8.75 7.85C8.75 7.02 8.08 6.35 7.25 6.35C6.42 6.35 5.75 7.02 5.75 7.85C5.75 8.68 6.42 9.35 7.25 9.35M18 17.5V13.6C18 11.51 16.88 10.28 15.17 10.28C13.86 10.28 13.28 11 12.95 11.52V10.5H10.5C10.53 11.2 10.5 17.5 10.5 17.5H13V13.6C13 13.39 13.02 13.18 13.08 13.03C13.25 12.61 13.64 12.18 14.3 12.18C15.15 12.18 15.5 12.83 15.5 13.78V17.5H18Z" />
        </svg>
    );
}

function formatClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
}

export default function ContactSection() {
    const { playSuccessSFX, showToast } = usePortfolio();
    const [clock, setClock] = useState(formatClock);
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

    useEffect(() => {
        const timer = setInterval(() => setClock(formatClock()), 1000);
        return () => clearInterval(timer);
    }, []);

    const copyText = (value) => {
        navigator.clipboard
            .writeText(value)
            .then(() => {
                playSuccessSFX();
                showToast(`Copied to clipboard: ${value}`);
            })
            .catch(() => showToast('Failed to copy to clipboard'));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            showToast('Please complete all required fields.');
            return;
        }
        playSuccessSFX();
        showToast(`Transmission received from ${form.name.trim()}! Thank you.`);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[INITIATE TRANSMISSION]</div>
                    <h2 className="section-title">
                        <ScrambleText text="GET IN TOUCH" />
                    </h2>
                    <p className="section-desc">
                        Looking for a passionate Software Developer or aspiring Game Developer? Let&apos;s connect and build something great.
                    </p>
                </div>

                <div className="contact-wrapper">
                    <div className="contact-info-panel">
                        <div className="world-clock-widget">
                            <div className="clock-label">CURRENT COORDINATE / TIME:</div>
                            <div className="clock-display">
                                <span className="clock-time">{clock}</span>
                                <span className="clock-tz">LOCAL (IST)</span>
                            </div>
                            <div className="clock-status">
                                <span className="status-radar-ping" />
                                <span>OPEN TO SOFTWARE &amp; GAME DEV ROLES</span>
                            </div>
                        </div>

                        <div className="contact-links-list">
                            <div className="contact-channel-item">
                                <div className="channel-with-icon">
                                    <span className="channel-icon-badge" aria-hidden="true">
                                        <Mail size={18} />
                                    </span>
                                    <div className="channel-details">
                                        <span className="channel-label">EMAIL DIRECT</span>
                                        <div className="channel-action-row">
                                            <a href={`mailto:${CONTACT_INFO.email}`} className="channel-link">
                                                {CONTACT_INFO.email}
                                            </a>
                                            <Magnetic strength={18}>
                                                <button
                                                    className="btn-copy-chip"
                                                    onClick={() => copyText(CONTACT_INFO.email)}
                                                >
                                                    COPY
                                                </button>
                                            </Magnetic>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-channel-item">
                                <div className="channel-with-icon">
                                    <span className="channel-icon-badge" aria-hidden="true">
                                        <Phone size={18} />
                                    </span>
                                    <div className="channel-details">
                                        <span className="channel-label">PHONE</span>
                                        <div className="channel-action-row">
                                            <a href={CONTACT_INFO.phoneHref} className="channel-link">
                                                {CONTACT_INFO.phone}
                                            </a>
                                            <Magnetic strength={18}>
                                                <button
                                                    className="btn-copy-chip"
                                                    onClick={() => copyText(CONTACT_INFO.phone)}
                                                >
                                                    COPY
                                                </button>
                                            </Magnetic>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-channel-item">
                                <div className="channel-with-icon">
                                    <span className="channel-icon-badge" aria-hidden="true">
                                        <GitHubIcon />
                                    </span>
                                    <div className="channel-details">
                                        <span className="channel-label">GITHUB REPOSITORIES</span>
                                        <div className="channel-action-row">
                                            <a
                                                href={CONTACT_INFO.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="channel-link"
                                            >
                                                {CONTACT_INFO.githubLabel}
                                            </a>
                                            <Magnetic strength={18}>
                                                <button
                                                    className="btn-copy-chip"
                                                    onClick={() => copyText(CONTACT_INFO.github)}
                                                >
                                                    COPY
                                                </button>
                                            </Magnetic>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-channel-item">
                                <div className="channel-with-icon">
                                    <span className="channel-icon-badge" aria-hidden="true">
                                        <LinkedInIcon />
                                    </span>
                                    <div className="channel-details">
                                        <span className="channel-label">LINKEDIN NETWORK</span>
                                        <div className="channel-action-row">
                                            <a
                                                href={CONTACT_INFO.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="channel-link"
                                            >
                                                {CONTACT_INFO.linkedinLabel}
                                            </a>
                                            <Magnetic strength={18}>
                                                <button
                                                    className="btn-copy-chip"
                                                    onClick={() => copyText(CONTACT_INFO.linkedin)}
                                                >
                                                    COPY
                                                </button>
                                            </Magnetic>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-channel-item">
                                <div className="channel-with-icon">
                                    <span className="channel-icon-badge" aria-hidden="true">
                                        <MapPin size={18} />
                                    </span>
                                    <div className="channel-details">
                                        <span className="channel-label">LOCATION</span>
                                        <p className="channel-text">{CONTACT_INFO.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-panel">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="input-box">
                                    <label htmlFor="userName">YOUR NAME</label>
                                    <input
                                        type="text"
                                        id="userName"
                                        required
                                        placeholder="e.g. Alex Mercer"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    />
                                    <span className="input-focus-beam" />
                                </div>
                                <div className="input-box">
                                    <label htmlFor="userEmail">YOUR EMAIL</label>
                                    <input
                                        type="email"
                                        id="userEmail"
                                        required
                                        placeholder="e.g. alex@domain.com"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                    <span className="input-focus-beam" />
                                </div>
                            </div>

                            <div className="input-box">
                                <label htmlFor="userSubject">PROJECT TYPE</label>
                                <input
                                    type="text"
                                    id="userSubject"
                                    placeholder="e.g. Full-Stack App / Game Dev / Collaboration"
                                    value={form.subject}
                                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                />
                                <span className="input-focus-beam" />
                            </div>

                            <div className="input-box">
                                <label htmlFor="userMessage">MESSAGE TRANSMISSION</label>
                                <textarea
                                    id="userMessage"
                                    rows="5"
                                    required
                                    placeholder="Describe your concept, scope, and objectives..."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                />
                                <span className="input-focus-beam" />
                            </div>

                            <Magnetic strength={22}>
                                <button type="submit" className="btn btn-primary btn-submit" data-cursor="TRANSMIT">
                                    <span>TRANSMIT MESSAGE</span>
                                    <span>&rarr;</span>
                                </button>
                            </Magnetic>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
