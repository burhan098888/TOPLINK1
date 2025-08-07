import React, { useState, useEffect } from 'react';
import '../css/FloatingContact.css';

const FloatingContact = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const contacts = [
    {
      href: "https://t.me/HELPDESK_YUSCOM",
      className: "telegram",
      icon: "fab fa-telegram-plane",
      title: "Telegram",
      label: "Chat via Telegram"
    },
    {
      href: "https://wa.me/6281234567890",
      className: "whatsapp",
      icon: "fab fa-whatsapp",
      title: "WhatsApp",
      label: "Chat via WhatsApp"
    },
    {
      href: "mailto:support@yuscom.co.id",
      className: "email",
      icon: "fas fa-envelope",
      title: "Email",
      label: "Send Email"
    },
    {
      href: "tel:+6281234567890",
      className: "phone",
      icon: "fas fa-phone",
      title: "Phone",
      label: "Call Us"
    }
  ];

  return (
    <div className={`floating-contact ${isVisible ? 'visible' : ''}`}>
      {contacts.map((contact, index) => (
        <a
          key={index}
          href={contact.href}
          className={`contact-btn ${contact.className}`}
          title={contact.title}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={contact.label}
        >
          <i className={contact.icon}></i>
          <span className="contact-tooltip">{contact.title}</span>
        </a>
      ))}
    </div>
  );
};

export default FloatingContact;