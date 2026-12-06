import Link from "next/link";
import Portrait from "@/components/Portrait";
import PostCard from "@/components/PostCard";
import { HeroArt } from "@/components/TelecomArt";
import {
  awards,
  bio,
  certifications,
  clients,
  contact,
  currentRole,
  education,
  experience,
  highlights,
  pillars,
  projects,
  regions,
  site,
  skills,
} from "@/data/profile";
import { getAllPosts } from "@/lib/blog";

function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" aria-labelledby="hero-name">
        <HeroArt />
        <div className="container">
          <div>
            <span className="eyebrow">Telecom Core Networks · 2G to 5G</span>
            <h1 id="hero-name">{site.displayName}</h1>
            <ul className="hero-title" aria-label="Professional title">
              {site.titleParts.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="hero-tagline">{site.tagline}</p>
            <div className="hero-actions">
              <Link href="/#contact" className="btn btn-primary">
                Start a conversation
              </Link>
              <Link href="/#experience" className="btn btn-ghost">
                View career
              </Link>
            </div>
            <div className="hero-meta">
              <span>{contact.location}</span>
              <span>Serving operators across Europe, Africa &amp; Asia</span>
            </div>
          </div>
          <div className="hero-portrait">
            <Portrait priority />
          </div>
        </div>
      </section>

      {/* ---------- Metrics ---------- */}
      <section className="metrics" aria-label="Career highlights">
        <div className="container">
          {highlights.map((h) => (
            <div className="metric" key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="section">
        <div className="container">
          <SectionHead eyebrow="Profile" title="Executive biography" />
          <div className="about">
            <aside className="about-aside">
              <ul className="about-facts">
                <li><span>Current role</span><span>{currentRole.designation}</span></li>
                <li><span>Organisation</span><span>{currentRole.company}</span></li>
                <li><span>Experience</span><span>18+ years</span></li>
                <li><span>Base</span><span>{contact.location}</span></li>
                <li><span>Languages</span><span>English, Tamil, Hindi, Malayalam</span></li>
              </ul>
            </aside>
            <div className="about-body">
              <p className="lead">{bio.lead}</p>
              {bio.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Expertise pillars ---------- */}
      <section id="expertise" className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Expertise"
            title="Five disciplines, one end-to-end view of the network"
            intro="From voice calls and SIM registration in the circuit-switched core, to the policy and charging decisions made for every data session, to the probes that assure service and the controls that keep the estate secure."
          />
          <div className="pillars">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.title}>
                <span className="num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="section">
        <div className="container">
          <SectionHead
            eyebrow="Career"
            title="Professional experience"
            intro="A progression from core network operations at Nokia Siemens Networks to leading European service-assurance and security programmes at Capgemini Engineering."
          />
          <div className="timeline">
            {experience.map((e) => (
              <article className="employer" key={e.company}>
                <div className="employer-head">
                  <h3>{e.company}</h3>
                  <p>{e.tenure}</p>
                </div>
                <div>
                  {e.roles.map((r) => (
                    <div className="role" key={r.title}>
                      <h4>{r.title}</h4>
                      <span className="period">{r.period}</span>
                      <ul>
                        {r.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Selected programmes"
            title="Transformation, assurance and security programmes"
            intro="Representative engagements across packet core, charging, service assurance, security and automation."
          />
          <div className="cards">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <span className="tag">{p.category}</span>
                <h3>{p.title}</h3>
                <div className="client">{p.client}</div>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills matrix ---------- */}
      <section id="skills" className="section">
        <div className="container">
          <SectionHead eyebrow="Capabilities" title="Technology & leadership matrix" />
          <div className="matrix">
            {skills.map((s) => (
              <div className="matrix-row" key={s.group}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Credentials ---------- */}
      <section id="credentials" className="section alt">
        <div className="container">
          <SectionHead eyebrow="Credentials" title="Certifications, recognition & education" />
          <div className="creds">
            <div>
              <h3>Certifications</h3>
              <ul className="cred-list">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span>{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Awards</h3>
              <ul className="cred-list">
                {awards.map((a) => (
                  <li key={a.name}>
                    <strong>{a.name}</strong>
                    <span>{a.issuer} · {a.year}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Education</h3>
              <ul className="cred-list">
                {education.map((e) => (
                  <li key={e.degree}>
                    <strong>{e.degree}</strong>
                    <span>{e.school} · {e.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Clients ---------- */}
      <section id="clients" className="section">
        <div className="container">
          <SectionHead
            eyebrow="Operator experience"
            title="Trusted across operator networks"
            intro="Operators and MVNOs supported through Capgemini Engineering, Ericsson, Plintron and Nokia Siemens Networks."
          />
          <ul className="clients">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="regions">Delivery footprint: {regions.join(" · ")}</p>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      {posts.length > 0 && (
        <section id="insights" className="section alt">
          <div className="container">
            <SectionHead
              eyebrow="Thought leadership"
              title="Telecom insights"
              intro="Perspectives on 5G core evolution, charging, service assurance, security and AI-driven operations."
            />
            <div className="post-grid">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
            <p style={{ marginTop: 32 }}>
              <Link href="/blog/" className="btn btn-outline">All insights →</Link>
            </p>
          </div>
        </section>
      )}

      {/* ---------- Contact ---------- */}
      <section id="contact" className="section">
        <div className="container">
          <div className="contact">
            <div>
              <span className="eyebrow">Contact</span>
              <h2>Let&apos;s discuss your network priorities</h2>
              <p>
                Available for senior roles in core networks, OSS/BSS service assurance and telecom security with
                European operators, vendors and consultancies. {contact.mobility}
              </p>
              <div className="contact-actions">
                <a href={`mailto:${contact.email}`} className="btn btn-solid">{contact.email}</a>
                <a href={contact.linkedin} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
