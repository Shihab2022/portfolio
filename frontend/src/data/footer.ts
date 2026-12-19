import { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa6";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export interface TechBadge {
  name: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export interface ContactItem {
  icon: IconType;
  label: string;
  value: string;
  href: string;
}

export interface SocialLink {
  icon: IconType;
  label: string;
  href: string;
}

export interface FooterData {
  name: string;
  tagline: string;
  availability: {
    status: boolean;
    label: string;
    subtext: string;
  };
  navigationLinks: NavigationLink[];
  contactInfo: ContactItem[];
  socialLinks: SocialLink[];
  techStack: TechBadge[];
}

export const footerData: FooterData = {
  name: "Md Shihab Uddin",
  tagline:
    "Full-stack engineer building production web applications, geospatial visualization tools (Deck.gl, Mapbox, Kepler.gl), and real-time AI-powered systems.",
  availability: {
    status: true,
    label: "Actively Seeking Full-Time Roles",
    subtext: "Open to Remote · Dhaka, Bangladesh",
  },
  navigationLinks: [
    { label: "Home", href: "/#home" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],
  contactInfo: [
    {
      icon: FiMail,
      label: "Email",
      value: "uddinmdshihab452@gmail.com",
      href: "mailto:uddinmdshihab452@gmail.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+880 1778825868",
      href: "tel:+8801778825868",
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: "Dhaka, Bangladesh",
      href: "https://www.google.com/maps/place/Dhaka",
    },
  ],
  socialLinks: [
    {
      icon: FaGithub,
      label: "GitHub",
      href: "https://github.com/Shihab2022",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shihab2023",
    },
    {
      icon: FaFacebook,
      label: "Facebook",
      href: "https://www.facebook.com/mdshihab.uddin.92372446",
    },
    {
      icon: FiMail,
      label: "Email",
      href: "mailto:uddinmdshihab452@gmail.com",
    },
  ],
  techStack: [
    { name: "Next.js" },
    { name: "React" },
    { name: "TypeScript" },
    { name: "Tailwind CSS" },
    { name: "Node.js" },
    { name: "PostgreSQL" },
  ],
};
