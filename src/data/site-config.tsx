import {
  Instagram,
  Youtube,
  Linkedin,
  type LucideIcon,
} from "lucide-react";

export interface SiteConfig {
  name: string;
  alias: string;
  title: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  location: string;
  whatsapp: string;
  /** Calendly link used by every "Book a call" button and the contact page embed. */
  bookingUrl: string;
  fiverrUrl: string;
  social: {
    name: string;
    url: string;
    icon: LucideIcon;
  }[];
  navLinks: {
    name: string;
    href: string;
    children?: { name: string; href: string; description: string }[];
  }[];
}

export const siteConfig: SiteConfig = {
  name: "erson.studio",
  alias: "Erson",
  title: "Personal-Brand Partner for Coaches & Experts",
  description:
    "Strategy, scripts, directed shoots, editing and posting for coaches, consultants and experts. You show up on camera twice a month.",
  url: "https://www.erson.studio",
  email: "contact@erson.studio",
  phone: "+977 9825968458",
  location: "Kathmandu, Nepal · working with clients in US, UK, CA & AU time zones",
  whatsapp: "9779825968458",
  bookingUrl: "https://calendly.com/erson/consultation-meeting",
  fiverrUrl: "https://www.fiverr.com/erson77",
  social: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/erson.editz/",
      icon: Instagram,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@ersoneditz",
      icon: Youtube,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ersoneditz/",
      icon: Linkedin,
    },
  ],
  navLinks: [
    { name: "For coaches", href: "/coaches" },
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
    { name: "Case studies", href: "/blogs" },
    { name: "About", href: "/about" },
  ],
};

// Custom Fiverr icon component
export const FiverrIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-.85c-.546 0-.84.41-.84 1.092v2.466h-1.61v-3.558h-.684c-.547 0-.84.41-.84 1.092v2.466h-1.61v-4.874h1.61v.74c.264-.574.626-.74 1.163-.74h1.972v.74c.264-.574.625-.74 1.162-.74h.527v1.316zm-6.786 1.501h-3.359c.088.546.43.858 1.006.858.43 0 .732-.175.878-.476l1.453.4c-.36.82-1.201 1.288-2.343 1.288-1.668 0-2.72-1.063-2.72-2.586 0-1.522 1.052-2.586 2.665-2.586 1.554 0 2.42.947 2.42 2.47v.632zm-1.514-1.026c-.087-.443-.41-.741-.893-.741-.508 0-.832.323-.919.741h1.812zm-5.304 2.33c.508 0 .85-.235.85-.545 0-.362-.21-.482-.85-.612-.894-.192-1.975-.449-1.975-1.671 0-1.012.805-1.72 2.132-1.72 1.143 0 1.987.54 2.245 1.406l-1.453.399c-.086-.318-.362-.534-.805-.534-.436 0-.72.178-.72.48 0 .362.272.457.896.575.867.174 1.923.436 1.923 1.695 0 1.098-.88 1.77-2.256 1.77-1.213 0-2.12-.58-2.406-1.462l1.492-.4c.124.412.42.618.927.618zm-3.172-3.952h1.61v4.874h-1.61v-4.874zm-.795-1.879a.988.988 0 0 1 .994-.982.991.991 0 0 1 .997.982.992.992 0 0 1-.997.983.988.988 0 0 1-.994-.983zm-3.91 4.274h2.803v1.295H3.074v-6.633H6.8v1.295H4.683v1.618h1.915v1.295H4.683v1.13h-.002z" />
  </svg>
);
