import React from 'react';
import { MdMail } from 'react-icons/md';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import ContactForm from './ContactForm';
import SectionGlow from '../General/SectionGlow';
import SectionHeading from '../General/SectionHeading';
import Reveal from '../General/Reveal';
import Signature from '../General/Signature';

const contactLinks = [
  { label: 'yousseframadan@proton.me', url: 'mailto:yousseframadan@proton.me', icon: MdMail },
  { label: 'linkedin.com/in/youssefry', url: 'https://linkedin.com/in/youssefry', icon: FaLinkedin },
  { label: 'github.com/youssefry01', url: 'https://github.com/youssefry01', icon: FaGithub },
];

const Contact = () => {
  return (
    <section id="contact" className="relative overflow-clip w-full bg-(--color-bg) px-6 py-20 lg:py-28">
      <SectionGlow />
      <div className="relative max-w-4xl mx-auto">
        <SectionHeading label="Contact" title="Let's talk" className="mb-4" />
        <Reveal delay={80}>
          <p className="text-text-muted text-lg max-w-xl mb-12">
            Have a role or project in mind? I'm always open to discussing new opportunities.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <Reveal delay={120} className="flex flex-col">
            <ul className="flex flex-col gap-3">
              {contactLinks.map(({ label, url, icon }) => {
                const Icon = icon;
                return (
                  <li key={url}>
                    <a
                      href={url}
                      target={url.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-text font-medium hover:text-link transition-colors"
                    >
                      <span className="flex items-center justify-center size-10 rounded-full border border-border text-text-muted transition-colors group-hover:border-link group-hover:text-link">
                        <Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <Signature className="hidden lg:block w-64 mt-auto pt-10 text-text" />
          </Reveal>

          <Reveal delay={200}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
