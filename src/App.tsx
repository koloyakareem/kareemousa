import { useEffect, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  Download,
  FileText,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Network,
  Phone,
  Radar,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  User,
} from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Blog } from '@/components/blog';
import { BlogPostPage } from '@/components/blog-post';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

const queryClient = new QueryClient();

const EMAIL = 'kareemousa17@gmail.com';
const PHONE = '+20 11 2431 6703';
const LINKEDIN = 'https://www.linkedin.com/in/kareemousa/';
const GITHUB = 'https://github.com/koloyakareem';
const TRYHACKME = 'https://tryhackme.com/p/koloyakareem17';
const RESUME = `${import.meta.env.BASE_URL}Kareem-Mousa-Mahmoud-Resume.pdf`;

type TabKey = 'about' | 'portfolio' | 'resume' | 'blog' | 'certificates' | 'contact';

const tabs: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'about', label: 'About', icon: User },
  { key: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { key: 'resume', label: 'Résumé', icon: FileText },
  { key: 'blog', label: 'Blog', icon: BookOpen },
  { key: 'certificates', label: 'Certificates', icon: Award },
  { key: 'contact', label: 'Contact', icon: Mail },
];

const focusAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Web application security',
    description:
      'Injection, XSS, CSRF, broken authentication, race conditions, and access-control flaws — tested with Burp Suite Professional and documented with reproducible evidence.',
    icon: Bug,
  },
  {
    title: 'Active Directory security',
    description:
      'Kerberoasting, AS-REP Roasting, SMB relay, LLMNR poisoning, and pass-the-hash in a multi-domain lab built end to end.',
    icon: Network,
  },
  {
    title: 'Infrastructure & network security',
    description:
      'Reconnaissance, enumeration, exploitation, privilege escalation, and post-exploitation across realistic network targets.',
    icon: Server,
  },
  {
    title: 'Reporting & remediation',
    description:
      'Clear impact, prioritized fixes, and technical reports written for developers and system owners — not just for the file.',
    icon: ClipboardCheck,
  },
];

const highlights: { title: string; meta: string; description: string; tags: string[]; icon: LucideIcon }[] = [
  {
    title: 'SmartShield IPS attack-testing framework',
    meta: 'Graduation project · Spring 2026',
    description:
      'Designed adversarial tests for an intrusion prevention system across web, network, and OT layers. Identified critical bypasses and worked with developers until 100% of them were closed.',
    tags: ['XSS', 'Auth bypass', 'Race conditions', 'OT security'],
    icon: ShieldCheck,
  },
  {
    title: '50+ PortSwigger labs resolved',
    meta: 'Web application security · 2026',
    description:
      'Completed a focused run through PortSwigger Web Security Academy labs covering injection, XSS, CSRF, authentication, access control, and race conditions with a 100% resolution rate.',
    tags: ['Burp Suite Pro', 'OWASP Top 10', 'Web exploitation'],
    icon: Target,
  },
  {
    title: 'Full Active Directory domain compromise',
    meta: 'Multi-domain lab · 2026',
    description:
      'Built and attacked a multi-domain Active Directory environment, chaining LLMNR poisoning, SMB relay, credential access, and Kerberoasting to full domain compromise.',
    tags: ['BloodHound', 'Impacket', 'Mimikatz'],
    icon: Network,
  },
];

const approach = [
  ['01', 'Get oriented', 'Understand how the system really works before testing: data flows, trust boundaries, and the decisions that matter.'],
  ['02', 'Validate the finding', 'Reproduce the issue, rule out false positives, and confirm the real conditions required to exploit it.'],
  ['03', 'Prove impact safely', 'Collect just enough evidence to show business impact without disrupting production or exposing sensitive data.'],
  ['04', 'Document and fix', 'Write the finding clearly, prioritize the remediation, and stay available while the fix is implemented.'],
];

const caseStudies: {
  number: string;
  tag: string;
  title: string;
  description: string;
  result: string;
  resultLabel: string;
  tags: string[];
  icon: LucideIcon;
}[] = [
  {
    number: '01',
    tag: 'Web application security / 2026',
    title: 'Breaking the path from input to impact.',
    description:
      'A focused web-security practice across 50+ PortSwigger labs, covering injection, XSS, CSRF, broken authentication, race conditions, and access-control weaknesses with Burp Suite Professional.',
    result: '50+',
    resultLabel: 'labs completed',
    tags: ['Burp Suite Pro', 'OWASP Top 10', 'Injection', 'Access control'],
    icon: Globe2,
  },
  {
    number: '02',
    tag: 'Active Directory security / 2026',
    title: 'A lab built to teach the domain where it breaks.',
    description:
      'Architected a multi-domain Active Directory lab to execute Kerberoasting, AS-REP Roasting, pass-the-hash, SMB relay, and LLMNR attacks using BloodHound, Mimikatz, and Impacket — then documented the remediation path.',
    result: 'Full',
    resultLabel: 'domain compromise verified',
    tags: ['BloodHound', 'Impacket', 'Mimikatz', 'Kerberos'],
    icon: Network,
  },
  {
    number: '03',
    tag: 'SmartShield IPS / Spring 2026',
    title: 'Testing the detector against the attacker.',
    description:
      'Designed an attack-testing framework for an intrusion prevention system, simulating XSS, authentication bypass, race conditions, resource exhaustion, adversarial AI, and OT-specific attacks across network and application layers.',
    result: '100%',
    resultLabel: 'identified bypasses closed',
    tags: ['IPS testing', 'Adversarial AI', 'OT security', 'Remediation'],
    icon: ShieldCheck,
  },
];

const experience = [
  {
    period: 'Jun 2026 — Present',
    role: 'Cybersecurity Intern',
    company: 'Digital Egypt Pioneers Initiative (DEPI)',
    location: 'Cairo, Egypt',
    points: [
      'Perform practical engagements across network enumeration, web application attacks, privilege escalation, password attacks, and post-exploitation.',
      'Architected a multi-domain Active Directory lab and achieved full domain compromise using BloodHound, CrackMapExec, Mimikatz, and Impacket.',
      'Resolved 50+ PortSwigger labs with a 100% completion rate and documented findings with remediation recommendations.',
    ],
  },
  {
    period: 'Spring 2026',
    role: 'Graduation Project Lead',
    company: 'SmartShield IPS · Attack-testing framework',
    location: 'Ain Shams University',
    points: [
      'Built an attack-testing framework simulating XSS, authentication bypass, race conditions, resource exhaustion, adversarial AI, and OT-specific attacks.',
      'Identified critical security vulnerabilities across network and application layers, then worked with developers through GitHub until every bypass was closed.',
    ],
  },
];

const certifications = [
  { name: 'CCNA v1.1 200-301', issuer: 'Cisco', area: 'Networking', icon: Network },
  { name: 'Practical Ethical Hacking (PEH)', issuer: 'TCM Security', area: 'Offensive security', icon: Crosshair },
  { name: 'Red Hat Linux System Administration 1', issuer: 'Red Hat', area: 'Linux administration', icon: Terminal },
  { name: 'eJPT v2', issuer: 'INE Security', area: 'Penetration testing', icon: ShieldCheck },
  { name: 'Cybersecurity Path', issuer: 'ITI Mahara-Tech', area: 'Cybersecurity foundation', icon: GraduationCap },
  { name: 'OWASP Top 10 (Web)', issuer: 'ITI Mahara-Tech', area: 'Web security', icon: Lock },
];

const tools = [
  'Nmap',
  'Burp Suite',
  'Metasploit',
  'Hashcat',
  'Hydra',
  'Wireshark',
  'SQLmap',
  'BloodHound',
  'Mimikatz',
  'Impacket',
  'CrackMapExec',
  'ffuf',
  'Python',
  'Bash',
  'Linux',
];

function getTabFromHash(hash: string): TabKey {
  const key = hash.replace(/^#\/?/, '') as TabKey;
  return tabs.some((tab) => tab.key === key) ? key : 'about';
}

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return hash;
}

function Sidebar() {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = RESUME;
    link.download = 'Kareem-Mousa-Mahmoud-Resume.pdf';
    link.click();
  };

  return (
    <aside className="profile-card">
      <div className="profile-photo">
        <img src={`${import.meta.env.BASE_URL}profile-portrait.jpg`} alt="Kareem Mousa Mahmoud" />
      </div>
      <div className="profile-identity">
        <h1>Kareem Mousa Mahmoud</h1>
        <p>Penetration Tester <span>·</span> Security Engineer</p>
      </div>
      <p className="profile-summary">
        I test web applications, networks, and Active Directory environments — then turn the findings
        into fixes teams can actually ship.
      </p>

      <div className="availability-pill">
        <span className="status-dot" /> Open to security roles
      </div>

      <div className="profile-details">
        <a href={`mailto:${EMAIL}`}>
          <Mail size={16} />
          <span>
            <small>Email</small>
            {EMAIL}
          </span>
        </a>
        <a href={`tel:+201124316703`}>
          <Phone size={16} />
          <span>
            <small>Phone</small>
            {PHONE}
          </span>
        </a>
        <div>
          <MapPin size={16} />
          <span>
            <small>Location</small>
            Cairo, Egypt
          </span>
        </div>
      </div>

      <div className="profile-socials" aria-label="Social profiles">
        <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
          <Linkedin size={17} />
        </a>
        <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
          <Github size={17} />
        </a>
        <a href={TRYHACKME} target="_blank" rel="noopener" aria-label="TryHackMe" className="social-text">
          THM
        </a>
        <a href={`mailto:${EMAIL}`} aria-label="Email">
          <Mail size={17} />
        </a>
      </div>

      <button type="button" className="button button-full" onClick={downloadResume}>
        <Download size={15} /> Download résumé
      </button>
    </aside>
  );
}

function AboutPanel() {
  return (
    <section className="tab-panel" data-testid="section-about">
      <header className="panel-header">
        <div>
          <div className="eyebrow">About me</div>
          <h2 className="panel-title">
            Security work,
            <br />
            done properly.
          </h2>
        </div>
        <p className="panel-lede">
          I am a penetration tester focused on web applications, infrastructure, and Active Directory.
          I care about the part that comes after the exploit: proving the impact and helping the team
          close the gap.
        </p>
      </header>

      <div className="about-copy">
        <p>
          I recently completed a B.Sc. in Electrical Engineering, Computer &amp; Systems at Ain Shams
          University, and I am currently a Cybersecurity Intern at the Digital Egypt Pioneers
          Initiative. My work covers the full testing loop — reconnaissance, exploitation,
          post-exploitation, and reporting.
        </p>
        <p>
          I document as I test. A finding is only useful when another engineer can reproduce it,
          understand why it matters, and fix it without guessing. That is the standard I hold my own
          work to.
        </p>
      </div>

      <div className="section-subhead">
        <h3>What I&apos;m doing</h3>
        <span>Current focus</span>
      </div>
      <div className="focus-grid">
        {focusAreas.map(({ title, description, icon: Icon }) => (
          <article className="focus-card" key={title}>
            <span className="focus-icon">
              <Icon size={21} />
            </span>
            <h4>{title}</h4>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="metric-strip">
        <div>
          <strong>50+</strong>
          <span>PortSwigger labs completed</span>
        </div>
        <div>
          <strong>06</strong>
          <span>Certifications and training paths</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>SmartShield bypasses closed</span>
        </div>
      </div>

      <div className="section-subhead">
        <h3>Selected highlights</h3>
        <span>Proof, not theatre</span>
      </div>
      <div className="highlight-grid">
        {highlights.map(({ title, meta, description, tags, icon: Icon }) => (
          <article className="highlight-card" key={title}>
            <div className="highlight-top">
              <span className="highlight-icon">
                <Icon size={19} />
              </span>
              <small>{meta}</small>
            </div>
            <h4>{title}</h4>
            <p>{description}</p>
            <div className="tag-row">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="section-subhead">
        <h3>How I work</h3>
        <span>Method</span>
      </div>
      <div className="approach-list">
        {approach.map(([number, title, description]) => (
          <article className="approach-item" key={number}>
            <span className="approach-number">{number}</span>
            <div>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortfolioPanel() {
  return (
    <section className="tab-panel" data-testid="section-portfolio">
      <header className="panel-header">
        <div>
          <div className="eyebrow">Portfolio</div>
          <h2 className="panel-title">Selected work.</h2>
        </div>
        <p className="panel-lede">
          Three examples of how I approach a target: enumerate deeply, prove the finding, and leave
          the team with a clear remediation path.
        </p>
      </header>

      <div className="project-list">
        {caseStudies.map((study) => {
          const Icon = study.icon;
          return (
            <article className="project-card" key={study.number}>
              <div className="project-visual">
                <span className="project-number">{study.number}</span>
                <span className="project-icon">
                  <Icon size={34} />
                </span>
                <span className="project-result">
                  <strong>{study.result}</strong>
                  <small>{study.resultLabel}</small>
                </span>
              </div>
              <div className="project-body">
                <div className="project-tag">{study.tag}</div>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
                <div className="tag-row">
                  {study.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="text-link project-link"
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${study.title} — case study request`)}`}
                >
                  Request the case study <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="inline-cta">
        <div>
          <Sparkles size={18} />
          <span>
            <strong>Want the technical detail?</strong> I can share sanitized reports and walk through
            the methodology.
          </span>
        </div>
        <a className="button" href={`mailto:${EMAIL}?subject=Portfolio%20question`}>
          Get in touch <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}

function ResumePanel() {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = RESUME;
    link.download = 'Kareem-Mousa-Mahmoud-Resume.pdf';
    link.click();
  };

  return (
    <section className="tab-panel" data-testid="section-resume">
      <header className="panel-header">
        <div>
          <div className="eyebrow">Résumé</div>
          <h2 className="panel-title">Experience &amp; education.</h2>
        </div>
        <button type="button" className="button" onClick={downloadResume}>
          <Download size={15} /> Download PDF
        </button>
      </header>

      <div className="resume-layout">
        <div className="resume-main">
          <div className="section-subhead">
            <h3>Experience</h3>
            <span>Hands-on security work</span>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-head">
                  <div>
                    <h4>{item.role}</h4>
                    <p>
                      {item.company} <span>· {item.location}</span>
                    </p>
                  </div>
                  <small>{item.period}</small>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="section-subhead">
            <h3>Education</h3>
            <span>Ain Shams University</span>
          </div>
          <article className="education-card">
            <span className="focus-icon">
              <GraduationCap size={21} />
            </span>
            <div>
              <h4>B.Sc. Electrical Engineering — Computer &amp; Systems</h4>
              <p>Faculty of Engineering, Ain Shams University · Graduated Jun 2026</p>
            </div>
          </article>
        </div>

        <aside className="resume-side">
          <div className="side-card">
            <h3>Tools I work with</h3>
            <div className="tag-row">
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>

          <div className="side-card">
            <h3>Certifications</h3>
            <ul className="mini-list">
              {certifications.map((certification) => (
                <li key={certification.name}>
                  <CheckCircle2 size={14} />
                  <span>{certification.name}</span>
                </li>
              ))}
            </ul>
            <a className="text-link" href="#certificates">
              View certificate details <ArrowRight size={13} />
            </a>
          </div>

          <div className="side-card side-card-highlight">
            <Trophy size={18} />
            <h3>Available for full-time roles</h3>
            <p>Cairo, Egypt · Open to on-site and remote security teams.</p>
            <a className="button button-full" href={`mailto:${EMAIL}`}>
              Contact me <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function CertificatesPanel() {
  return (
    <section className="tab-panel" data-testid="section-certificates">
      <header className="panel-header">
        <div>
          <div className="eyebrow">Certificates</div>
          <h2 className="panel-title">Verified training.</h2>
        </div>
        <p className="panel-lede">
          Certifications and structured training paths across networking, Linux, offensive security,
          and web application security.
        </p>
      </header>

      <div className="certificate-grid">
        {certifications.map(({ name, issuer, area, icon: Icon }) => (
          <article className="certificate-card" key={name}>
            <div className="certificate-top">
              <span className="focus-icon">
                <Icon size={20} />
              </span>
              <span className="certificate-area">{area}</span>
            </div>
            <h3>{name}</h3>
            <p>{issuer}</p>
          </article>
        ))}
      </div>

      <div className="inline-cta">
        <div>
          <Award size={18} />
          <span>
            <strong>Certificates available on request.</strong> I can provide verification links or
            scanned copies with a job application.
          </span>
        </div>
        <a className="button" href={`mailto:${EMAIL}?subject=Certificate%20verification`}>
          Request verification <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}

function ContactPanel() {
  const links = [
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    { label: 'Phone', value: PHONE, href: 'tel:+201124316703', icon: Phone },
    { label: 'LinkedIn', value: 'in/kareemousa', href: LINKEDIN, icon: Linkedin },
    { label: 'GitHub', value: 'koloyakareem', href: GITHUB, icon: Github },
    { label: 'TryHackMe', value: 'koloyakareem17', href: TRYHACKME, icon: Radar },
  ];

  return (
    <section className="tab-panel" data-testid="section-contact">
      <header className="panel-header">
        <div>
          <div className="eyebrow">Contact</div>
          <h2 className="panel-title">
            Let&apos;s secure
            <br />
            something.
          </h2>
        </div>
        <p className="panel-lede">
          I am looking for my first full-time security role. If your team needs someone who can test
          carefully, document clearly, and communicate with developers, let&apos;s talk.
        </p>
      </header>

      <div className="contact-layout">
        <div className="contact-list">
          {links.map(({ label, value, href, icon: Icon }) => (
            <a
              className="contact-item"
              href={href}
              key={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener' : undefined}
            >
              <span className="contact-icon">
                <Icon size={18} />
              </span>
              <span>
                <small>{label}</small>
                {value}
              </span>
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <aside className="contact-aside">
          <div className="side-card">
            <span className="availability-pill">
              <span className="status-dot" /> Open to opportunities
            </span>
            <h3>Full-time · Cairo or remote</h3>
            <p>
              Available for junior penetration testing, security analyst, and application security
              roles.
            </p>
            <a className="button button-full" href={`mailto:${EMAIL}?subject=Security%20role%20opportunity`}>
              Send an email <ArrowUpRight size={14} />
            </a>
            <a className="button button-ghost button-full" href={RESUME} download>
              <Download size={14} /> Download résumé
            </a>
          </div>
          <div className="side-card">
            <Target size={18} />
            <h3>What I am best at</h3>
            <p>
              Web application testing, Active Directory attack paths, and turning technical findings
              into remediation steps a team can act on.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Home({ activeTab }: { activeTab: TabKey }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const goToTab = (key: TabKey) => {
    window.location.hash = key;
  };

  const panels: Record<TabKey, ReactNode> = {
    about: <AboutPanel />,
    portfolio: <PortfolioPanel />,
    resume: <ResumePanel />,
    blog: <Blog />,
    certificates: <CertificatesPanel />,
    contact: <ContactPanel />,
  };

  return (
    <main className="site-shell">
      <div className="site-grid">
        <Sidebar />

        <div className="workspace">
          <header className="workspace-head">
            <div className="workspace-label">
              <span>Security portfolio</span>
              <small>2026 edition</small>
            </div>
            <nav className="tabs" role="tablist" aria-label="Portfolio sections">
              {tabs.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`tab ${activeTab === key ? 'is-active' : ''}`}
                  onClick={() => goToTab(key)}
                  data-testid={`tab-${key}`}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </header>

          <div className="panel-stage" key={activeTab}>
            {panels[activeTab]}
          </div>

          <footer className="site-footer">
            <span>© 2026 Kareem Mousa Mahmoud</span>
            <span>Built for the work behind the finding.</span>
          </footer>
        </div>
      </div>
    </main>
  );
}

function App() {
  const hash = useHashRoute();
  const postMatch = hash.match(/^#\/blog\/([a-z0-9-]+)/i);
  const activeTab = getTabFromHash(hash);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ErrorBoundary>
          {postMatch ? <BlogPostPage slug={postMatch[1]} /> : <Home activeTab={activeTab} />}
        </ErrorBoundary>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
