import Link from "next/link";
import { contact, site } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-sig">
          <div>
            <strong>{site.displayName}</strong>
            <div className="sig-title">{site.title}</div>
          </div>
          <div className="footer-links">
            <Link href="/#about">About</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/blog/">Insights</Link>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </div>
        </div>
        <div className="footer-base">
          <span>© {year} {site.name}. All rights reserved.</span>
          <span>{contact.location} · Open to opportunities across Europe</span>
        </div>
      </div>
    </footer>
  );
}
