import React from "react";

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mukunth-bs/",
    icon: "fa-brands fa-linkedin-in",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/MukunthBS/",
    icon: "fa-brands fa-github",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:bsmukunth@gmail.com",
    icon: "fa-regular fa-envelope",
  },
];

// A quiet row of labelled text links, styled like the nav: no container,
// underline fades in on hover.
const SocialLinks = ({ className = "", hide = [] }) => (
  <nav className={`links ${className}`} aria-label="Contact links">
    {links
      .filter(({ label }) => !hide.includes(label))
      .map(({ label, href, icon, external }) => (
      <a
        key={label}
        href={href}
        className="links-item"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <i className={`links-icon ${icon}`} aria-hidden="true"></i>
        <span className="links-label">{label}</span>
      </a>
    ))}
  </nav>
);

export default SocialLinks;
