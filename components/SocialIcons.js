import { SOCIALS } from '@/lib/socials';

// Resume has no icon, so it stays as text
const ICONS = {
  LinkedIn: <path d="M3.5 3.5h17v17h-17zM8 10.5V17M8 7.2v.1M11.8 17v-6.5M11.8 13.2c0-3.4 5-3.6 5 0V17" />,
  Phone: <path d="M6.5 3.5h3l1.8 4.6-2.2 1.6a12 12 0 0 0 5.2 5.2l1.6-2.2 4.6 1.8v3a2 2 0 0 1-2 2C10.6 19.5 4.500 13.4 4.5 5.5a2 2 0 0 1 2-2z" />,
  Email: <path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" />,
};

// web pages and PDFs open in a new tab
const newTab = (href) => (/^https?:|\.pdf$/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

/* social links for the menu, "Reach me" and the footer; an icon's name is read out and shown on hover.
   `names` picks which links to show (all of them if left out) */
export default function SocialIcons({ className, onClick, names }) {
  return (
    <ul className={className}>
      {SOCIALS.filter(([name]) => !names || names.includes(name)).map(([name, href]) => (
        <li key={name}>
          {name === 'Phone' ? (
            <span className="phone-text">
              <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>
              {href}
            </span>
          ) : ICONS[name] ? (
            <a href={href} onClick={onClick} aria-label={name} title={name} {...newTab(href)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>
            </a>
          ) : (
            <a className="text-link" href={href} onClick={onClick} {...newTab(href)}>{name}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
