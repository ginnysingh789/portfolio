import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';
import { personalInfo } from '@/data';
import GithubLogoIcon from './icons/github-logo-icon';

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
  text?: string;
}

const socialLinks: SocialLink[] = [
  {
    icon: <Mail className="w-4 h-4" />,
    href: `mailto:${personalInfo.email}`,
    label: 'Email',
    text: personalInfo.email,
  },
  {
    icon: <Phone className="w-4 h-4" />,
    href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    label: 'Phone',
    text: personalInfo.phone,
  },
  {
    icon: <FaLinkedin className="w-4 h-4" />,
    href: personalInfo.linkedin,
    label: 'LinkedIn',
    text: 'LinkedIn Profile',
  },
  {
    icon: <GithubLogoIcon />,
    href: personalInfo.github,
    label: 'GitHub',
    text: 'GitHub',
  },
];

function GetInTouch() {
  return (
    <footer className="flex flex-col gap-y-3 w-full py-4 text-center">
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
        {socialLinks.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 text-xs md:text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label={link.label}
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
      <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-2">
        © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </p>
    </footer>
  );
}

export default GetInTouch;
