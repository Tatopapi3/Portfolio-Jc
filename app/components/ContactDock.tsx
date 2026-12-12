import { Mail, FileText } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

/* A small, always-visible contact bar mounted once in the root layout, so email,
   LinkedIn, GitHub and the resume are one click away from every page. */

const LINKS = [
  { label: 'Email Juan',          href: 'mailto:juan.fernandez@pursuit.org',                       Icon: Mail,         external: false },
  { label: 'LinkedIn',            href: 'https://www.linkedin.com/in/juan-fernandez-336977172/',   Icon: LinkedinIcon, external: true  },
  { label: 'GitHub',              href: 'https://github.com/Tatopapi3',                            Icon: GithubIcon,   external: true  },
  { label: 'Resume (PDF)',        href: '/Juan_Fernandez_Resume.pdf',                              Icon: FileText,     external: true  },
] as const

export default function ContactDock() {
  return (
    <nav
      aria-label="Contact links"
      className="fixed z-40 bottom-3 right-3 md:bottom-6 md:right-6 max-md:[@media(max-height:700px)]:hidden flex items-center gap-1 rounded-full border border-white/15 bg-black/55 backdrop-blur-md p-1.5 shadow-lg shadow-black/30"
    >
      {LINKS.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white"
        >
          <Icon size={18} />
        </a>
      ))}
    </nav>
  )
}
