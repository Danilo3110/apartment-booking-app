import type { ReactNode } from 'react';
import { Clock, Mail, Phone } from 'lucide-react';
import { CONTACT } from '@/data/apartment';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/sr';
import InquiryForm from './InquiryForm';
import SectionHead from './SectionHead';

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export default function Contact({ lang, dict }: Props) {
  const { contact, form, seasons } = dict;
  const seasonNames = {
    low: seasons.low.name,
    summer: seasons.summer.name,
    winter: seasons.winter.name,
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-title"
      className="bg-primary py-section text-white"
    >
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-18">
        <div>
          <SectionHead
            eyebrow={contact.eyebrow}
            title={contact.title}
            lead={contact.lead}
            titleId="inquiry-title"
            light
          />
          <ul className="mt-8 grid gap-5">
            <ContactDetail icon={<Phone size={20} aria-hidden="true" />} label={contact.phone}>
              <a href={CONTACT.phoneHref} className="hover:underline">
                {CONTACT.phone}
              </a>
            </ContactDetail>
            <ContactDetail icon={<Mail size={20} aria-hidden="true" />} label={contact.email}>
              <a href={`mailto:${CONTACT.email}`} className="hover:underline">
                {CONTACT.email}
              </a>
            </ContactDetail>
            <ContactDetail icon={<Clock size={20} aria-hidden="true" />} label={contact.response}>
              {contact.responseValue}
            </ContactDetail>
          </ul>
        </div>

        <InquiryForm lang={lang} texts={form} seasonNames={seasonNames} />
      </div>
    </section>
  );
}

type ContactDetailProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
};

function ContactDetail({ icon, label, children }: ContactDetailProps) {
  return (
    <li className="flex items-center gap-4">
      <span className="grid size-12 flex-none place-items-center rounded-full bg-white/10 text-accent-light">
        {icon}
      </span>
      <span>
        <small className="block text-[0.8rem] text-white/70">{label}</small>
        <span className="text-[1.05rem] font-bold">{children}</span>
      </span>
    </li>
  );
}
