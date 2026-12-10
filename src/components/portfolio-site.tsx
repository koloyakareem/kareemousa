import { useEffect, useMemo, useRef, useState, type ComponentType, type FormEvent, type MouseEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowDown,
  Award,
  Briefcase,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Crosshair,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Play,
  Radar,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { Blog } from '@/components/blog';
import { CountUp, Reveal } from '@/components/reveal';
import { TryHackMeIcon } from '@/components/tryhackme-icon';
import { SectionHead } from '@/components/section-head';

const EMAIL = 'kareemousa17@gmail.com';
const PHONE = '+20 11 2431 6703';
const LINKEDIN = 'https://www.linkedin.com/in/kareemousa/';
const GITHUB = 'https://github.com/koloyakareem';
const TRYHACKME = 'https://tryhackme.com/p/koloyakareem17';
const RESUME = `${import.meta.env.BASE_URL}Kareem-Mousa-Mahmoud-Resume.pdf`;
const NOTES = 'https://koloyakareem.github.io/kareemousanotion/';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'blog', label: 'Write-ups' },
  { id: 'contact', label: 'Contact' },
];

const NAV_IDS = navItems.map((item) => item.id);

const heroStats: { icon: LucideIcon; value: number; suffix: string; label: string }[] = [
  { icon: Target, value: 23, suffix: '', label: 'MITRE ATT&CK rules' },
  { icon: Award, value: 11, suffix: '', label: 'Courses & certs' },
  { icon: ShieldCheck, value: 100, suffix: '%', label: 'Bypasses closed' },
];

const focusAreas: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Security operations & threat hunting',
    description:
      'Tier 1/2 SOC triage in FortiSIEM and FortiAnalyzer, proactive hunts with MITRE ATT&CK and the Cyber Kill Chain, and custom Sigma detection rules.',
    icon: ShieldCheck,
  },
  {
    title: 'Offensive security & web exploitation',
    description:
      'Penetration testing and vulnerability assessment across OWASP Top 10 issues — SQLi, XSS, SSRF, IDOR — with Burp Suite Pro, Nmap, and out-of-band testing.',
    icon: Bug,
  },
  {
    title: 'Active Directory & infrastructure',
    description:
      'VMware ESXi and pfSense lab environments, Windows domain services, and attack-path discovery with BloodHound, Impacket, Mimikatz, and enum4linux.',
    icon: Network,
  },
  {
    title: 'AI & security automation',
    description:
      'Python, FastAPI, and multi-agent AI frameworks that automate reconnaissance, exploitation, evidence collection, and reporting.',
    icon: Terminal,
  },
];

const skills: {
  title: string;
  category: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}[] = [
  {
    title: 'Defensive security & SOC',
    category: 'Blue team',
    description: 'Detecting, hunting, and responding before an intrusion becomes a breach.',
    items: ['Threat hunting & SOC triage', 'Incident response & forensics', 'MITRE ATT&CK & Cyber Kill Chain', 'Sigma rules & log analysis', 'CALDERA adversary emulation'],
    icon: ShieldCheck,
  },
  {
    title: 'Offensive security',
    category: 'Red team',
    description: 'Proving how far an attacker can get — and documenting the path.',
    items: ['Penetration testing & assessment', 'OWASP Top 10', 'Web exploitation (SQLi, XSS, SSRF, IDOR)', 'Out-of-band (OOB) testing', 'Burp Suite Pro · Nmap · Metasploit'],
    icon: Bug,
  },
  {
    title: 'Active Directory & infrastructure',
    category: 'Infrastructure',
    description: 'Building and breaking the enterprise environments attackers target.',
    items: ['VMware ESXi & virtual labs', 'Active Directory & Windows domains', 'pfSense firewall', 'BloodHound · Impacket · Mimikatz', 'enum4linux'],
    icon: Network,
  },
  {
    title: 'SIEM & monitoring',
    category: 'Monitoring',
    description: 'Centralised detection with the logs and telemetry that actually matter.',
    items: ['FortiSIEM & FortiAnalyzer', 'Cisco CyberOps', 'ELK/HELK stack', 'Sysmon & Winlogbeat', 'Log aggregation'],
    icon: Radar,
  },
  {
    title: 'Networking & systems',
    category: 'Systems',
    description: 'The fundamentals underneath every attack and every defense.',
    items: ['TCP/IP & OSI model', 'DNS · DHCP · ARP · NAT', 'VLANs · routing & switching', 'Linux (Kali, Red Hat) & Windows Server', 'Network troubleshooting'],
    icon: Server,
  },
  {
    title: 'Scripting & automation',
    category: 'Automation',
    description: 'Automating the repetitive work so attention goes to the real signal.',
    items: ['Python', 'Bash & PowerShell', 'FastAPI', 'SQLite', 'Git & GitHub · Docker'],
    icon: Terminal,
  },
];

const experience = [
  {
    period: 'Dec 2026 — Present',
    role: 'SecOps: Threat Hunting & Incident Response',
    company: 'National Telecommunication Institute (NTI)',
    location: 'Cairo, Egypt',
    points: [
      'Triaged live network events using FortiSIEM and FortiAnalyzer, applying Cisco CyberOps frameworks to identify malicious activity and reduce false positives.',
      'Executed proactive hunts using MITRE ATT&CK and the Cyber Kill Chain, deployed CALDERA agents, and wrote custom Sigma rules for detection engineering.',
      'Built a multi-VM enterprise lab on VMware ESXi with a Domain Controller and pfSense, deploying Sysmon, Winlogbeat, and ELK/HELK for centralized log aggregation.',
      'Executed the full incident-response lifecycle — evidence preservation, forensics, and remediation — and wrote Python, PowerShell, and Bash scripts to automate log parsing and SOC workflows.',
    ],
  },
  {
    period: 'Jun 2026 — Dec 2026',
    role: 'Vulnerability Analyst & Penetration Tester',
    company: 'Digital Egypt Pioneers Initiative (DEPI)',
    location: 'Cairo, Egypt',
    points: [
      'Gained hands-on experience in IT infrastructure, Linux, networking, vulnerability analysis, and penetration testing.',
      'Configured Linux VMs and VMware lab environments, applying TCP/IP, DNS, DHCP, and routing fundamentals to troubleshoot system and network connectivity.',
      'Built and managed a multi-domain Active Directory environment covering Windows authentication, domain users, and network services.',
      'Used Wireshark, Nmap, and Linux troubleshooting tools to analyze network and system behavior and investigate security issues.',
      'Authored technical reports detailing vulnerabilities, troubleshooting results, and remediation recommendations.',
    ],
  },
];

type Project = {
  number: string;
  tag: string;
  title: string;
  description: string;
  result: string;
  resultLabel: string;
  tags: string[];
  icon: LucideIcon;
  pillars: { title: string; text: string }[];
  repo?: string;
  demo?: boolean;
};

const projects: Project[] = [
  {
    number: '01',
    tag: 'Threat hunting · Dec 2026',
    title: 'Hunting threats across a Linux fleet, automated.',
    description:
      'Engineered a concurrent SSH telemetry framework that automates threat hunting and incident triage across Linux fleets, parsing nine log sources and applying MITRE ATT&CK rules to surface brute force, persistence, and defense evasion.',
    result: '23',
    resultLabel: 'MITRE ATT&CK rules',
    tags: ['Python', 'MITRE ATT&CK', 'Docker', 'pytest'],
    icon: ShieldCheck,
    repo: 'https://github.com/koloyakareem/VM-Threat-Hunting-Dashboard',
    pillars: [
      { title: 'Log ingestion & detection', text: 'Parsed 9 Linux log sources and applied 23 MITRE ATT&CK rules to detect brute force, persistence, and defense evasion.' },
      { title: 'Triage & reporting', text: 'Built an allowlisting engine (admins, RFC1918) with temporal severity logic to suppress false positives, outputting JSON/Navigator exports for SIEM integration.' },
      { title: 'Validation', text: 'Proved reliability with a 105-test pytest suite and a Docker lab simulating an end-to-end adversary kill chain.' },
      { title: 'Concurrent collection', text: 'Collected telemetry over SSH in parallel so a single run can cover a fleet instead of one host at a time.' },
    ],
  },
  {
    number: '02',
    tag: 'AI security automation · Nov 2026',
    title: 'TapToHunt — an autonomous AI bug bounty hunter.',
    description:
      'A full-stack offensive-security framework orchestrating multi-agent AI to automate target reconnaissance, vulnerability exploitation, and evidence reporting, with a FastAPI command-and-control dashboard.',
    result: '20+',
    resultLabel: 'attack playbooks',
    tags: ['Multi-agent AI', 'Burp Suite MCP', 'FastAPI', 'SQLite'],
    icon: Crosshair,
    repo: 'https://github.com/koloyakareem/TTH',
    demo: true,
    pillars: [
      { title: 'Autonomous exploitation', text: 'Architected a multi-agent OpenCode runtime where an orchestrator delegates to 5 specialized sub-agents (OSINT, JS analysis, WAF-fuzzing, auth mapping) driven by 20+ attack playbooks.' },
      { title: 'Weaponized integration', text: 'Integrated Burp Suite Pro (MCP) for AI-driven out-of-band exploitation (blind SQLi, SSRF, XXE) and built a boot-time scope-lock to authorize targets safely.' },
      { title: 'Live C2 dashboard', text: 'Built a FastAPI command-and-control dashboard that proxies hunts as managed background jobs with real-time log streaming and automated evidence ingestion into a SQLite learning engine.' },
      { title: 'Learn continuously', text: 'Fed findings and evidence back into the learning engine to reduce false positives and sharpen the next hunt.' },
    ],
  },
  {
    number: '03',
    tag: 'Active Directory security · Sep 2026',
    title: 'A lab built to teach the domain where it breaks.',
    description:
      'Architected a multi-domain Active Directory environment on virtual machines to simulate a Windows enterprise network, then tested configuration weaknesses and attack paths with BloodHound, Impacket, Mimikatz, and enum4linux.',
    result: 'Full',
    resultLabel: 'domain attack paths mapped',
    tags: ['VMware', 'Active Directory', 'BloodHound', 'Impacket'],
    icon: Network,
    pillars: [
      { title: 'Build the range', text: 'Configured domain systems, users, authentication, networking, and security in a controlled VMware environment.' },
      { title: 'Test the domain', text: 'Performed security testing with BloodHound, Impacket, Mimikatz, and enum4linux to identify configuration weaknesses.' },
      { title: 'Map attack paths', text: 'Traced how identity and configuration weaknesses chain into domain-wide attack paths.' },
      { title: 'Keep it running', text: 'Troubleshot Windows, network, and domain issues while building and maintaining the lab.' },
    ],
  },
  {
    number: '04',
    tag: 'Graduation project · Spring 2026',
    title: 'Testing the detector against the attacker.',
    description:
      'Designed an attack-testing framework for the SmartShield intrusion prevention system, simulating XSS, authentication bypass, race conditions, resource exhaustion, adversarial AI, and OT-specific attacks across network and application layers — then worked with developers to close every bypass and lower false-positive detections.',
    result: '100%',
    resultLabel: 'identified bypasses closed',
    tags: ['IPS testing', 'Adversarial AI', 'OT security', 'Remediation'],
    icon: ShieldCheck,
    repo: 'https://github.com/7ksha/Smart-Shield_GP',
    pillars: [
      { title: 'Model the threats', text: 'Mapped the attack surface and defined adversarial scenarios across web, network, and OT layers.' },
      { title: 'Break the detector', text: 'Built reproducible bypasses for XSS, auth, race conditions, and resource-exhaustion defenses.' },
      { title: 'Work with developers', text: 'Turned every finding into a GitHub issue with reproduction steps and a proposed fix.' },
      { title: 'Verify the fix', text: 'Retested each bypass and tracked closure until 100% of identified issues were resolved.' },
    ],
  },
];

const certifications: { name: string; issuer: string; area: string; icon: LucideIcon; topics: string[]; link?: string }[] = [
  { name: 'Security Operations Center 101 (SOC 101)', issuer: 'TCM Academy', area: 'Security operations', icon: ShieldCheck, topics: ['SOC fundamentals', 'Triage & escalation', 'Detection & monitoring', 'Incident response'], link: 'https://tcm-sec.com/academy/security-operations-soc-101/' },
  { name: 'Cisco Certified Cybersecurity Associate (CyberOps)', issuer: 'Cisco', area: 'Security operations', icon: ShieldCheck, topics: ['SOC operations', 'Threat detection', 'Incident response', 'Network security'] },
  { name: 'eLearnSecurity Junior Penetration Tester (eJPT v2)', issuer: 'INE Security', area: 'Penetration testing', icon: ShieldCheck, topics: ['Host & network auditing', 'Web application attacks', 'Pivoting', 'Reporting'], link: 'https://ine.com/security/certifications/ejpt-certification' },
  { name: 'Practical Ethical Hacking (PEH)', issuer: 'ITI Mahara-Tech', area: 'Offensive security', icon: Crosshair, topics: ['Reconnaissance', 'Exploitation', 'Post-exploitation', 'Web attacks'], link: 'https://tcm-sec.com/academy/practical-ethical-hacking/' },
  { name: 'Red Hat Linux System Administration I', issuer: 'Red Hat', area: 'Linux administration', icon: Terminal, topics: ['Users & permissions', 'Services & systemd', 'Storage basics', 'Bash & automation'], link: 'https://www.credly.com/earner/earned/badge/a0c1e7b2-7453-4eca-ba9c-5a14fb5e3cfb' },
  { name: 'Cisco Certified Network Associate (CCNA) v1.1 200-301', issuer: 'Cisco', area: 'Networking', icon: Network, topics: ['Routing & switching', 'VLANs and trunking', 'IPv4 & IPv6', 'ACLs & security'], link: 'https://www.credly.com/badges/15a97ad3-e10f-4d2a-9836-fa5f851a25a5' },
  { name: 'OWASP Top 10 (Web)', issuer: 'ITI Mahara-Tech', area: 'Web security', icon: Lock, topics: ['Injection', 'Broken access control', 'XSS & CSRF', 'Security misconfiguration'], link: 'https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=nUb5aJB18i&qrcode=1' },
  { name: 'Cybersecurity Path Completion', issuer: 'ITI Mahara-Tech', area: 'Cybersecurity foundation', icon: GraduationCap, topics: ['Network security', 'Cryptography basics', 'SOC fundamentals', 'Risk & governance'] },
  { name: 'Microsoft Cybersecurity Bootcamp', issuer: 'Sprints x Microsoft', area: 'Cybersecurity bootcamp', icon: GraduationCap, topics: ['Security fundamentals', 'Cloud security', 'Threat detection', 'Incident response'], link: 'https://sprints.ai/en-eg/journeys/learning/ID%20-%20SPR%20-%204W975H/view-certificate-serial' },
  { name: 'Certified Cybersecurity Foundations', issuer: 'Hackviser', area: 'Cybersecurity foundation', icon: GraduationCap, topics: ['Network security', 'Cryptography basics', 'SOC fundamentals', 'Risk & governance'], link: 'https://hackviser.com/verify?id=HV-CORE-BNCMS84D' },
  { name: 'Introduction to Network Security', issuer: 'ITI Mahara-Tech', area: 'Network security', icon: ShieldCheck, topics: ['Threat landscape', 'Defense in depth', 'Access control', 'Secure protocols'], link: 'https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=Ls3UzVnnGG&qrcode=1' },
];

const approach = [
  ['01', 'Get oriented', 'Understand how the system really works before testing: data flows, trust boundaries, and the decisions that matter.'],
  ['02', 'Validate the finding', 'Reproduce the issue, rule out false positives, and confirm the real conditions required to exploit it.'],
  ['03', 'Prove impact safely', 'Collect just enough evidence to show business impact without disrupting production or exposing sensitive data.'],
  ['04', 'Document and fix', 'Write the finding clearly, prioritize the remediation, and stay available while the fix is implemented.'],
];

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`pf-socials ${className}`.trim()} aria-label="Social profiles">
      <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
        <Linkedin size={17} />
      </a>
      <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
        <Github size={17} />
      </a>
      <a
        href={TRYHACKME}
        target="_blank"
        rel="noopener"
        aria-label="TryHackMe — koloyakareem17"
        title="TryHackMe — koloyakareem17"
      >
        <TryHackMeIcon size={17} />
      </a>
      <a href={`mailto:${EMAIL}`} aria-label="Email">
        <Mail size={17} />
      </a>
    </div>
  );
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = window.scrollY + 150;
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= offset) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="pf-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />;
}

function Spotlight() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    if (reduced.matches || coarse.matches) return;
    let frame = 0;
    let x = window.innerWidth * 0.7;
    let y = window.innerHeight * 0.2;
    const apply = () => {
      frame = 0;
      document.documentElement.style.setProperty('--pf-mx', `${x}px`);
      document.documentElement.style.setProperty('--pf-my', `${y}px`);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="pf-spotlight" aria-hidden="true" />;
}

function SiteNav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`pf-nav ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="pf-nav-inner">
        <a className="pf-brand" href="#home" onClick={() => setOpen(false)} aria-label="Kareem Mousa Mahmoud — home">
          <span className="pf-brand-copy">
            <strong>Kareem Mousa</strong>
            <small>Security analyst</small>
          </span>
        </a>

        <nav className="pf-nav-links" aria-label="Sections">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={`pf-nav-link ${active === item.id ? 'is-active' : ''}`}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
          <a className="pf-nav-link pf-nav-external" href={NOTES} target="_blank" rel="noopener">
            Notes <ArrowUpRight size={13} />
          </a>
        </nav>

        <div className="pf-nav-actions">
          <a
            className="pf-icon-btn"
            href={TRYHACKME}
            target="_blank"
            rel="noopener"
            aria-label="TryHackMe — koloyakareem17"
            title="TryHackMe — koloyakareem17"
          >
            <TryHackMeIcon size={16} />
          </a>
          <a className="pf-icon-btn" href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a className="pf-icon-btn" href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a className="button button-sm pf-nav-resume" href={RESUME} download>
            <Download size={13} /> Résumé
          </a>
          <button
            type="button"
            className="pf-menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className={`pf-mobile-menu ${open ? 'is-open' : ''}`}>
        <nav aria-label="Mobile sections">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
              <ArrowRight size={14} />
            </a>
          ))}
          <a href={NOTES} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            Notes
            <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="pf-mobile-foot">
          <SocialLinks />
          <a className="button button-full" href={RESUME} download>
            <Download size={14} /> Download résumé
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section id="home" className="pf-hero">
      <div className="pf-container pf-hero-grid">
        <div className="pf-hero-copy">
          <Reveal>
            <span className="pf-status-pill">
              <span className="pf-pulse" aria-hidden="true" /> Open to security roles
            </span>
          </Reveal>

          <Reveal delay={70}>
            <h1 className="pf-hero-title">
              Hi, I&apos;m <span className="pf-grad">Kareem.</span>
              <br />
              I break systems
              <br />
              so teams can fix them.
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="pf-hero-sub">
              Security analyst <span>·</span> Penetration tester
            </p>
            <p className="pf-hero-lede">
              I work across both sides of security — blue-team detection with SIEM, threat hunting,
              and incident response, and red-team exploitation of web apps, networks, and Active
              Directory — then automate the repetitive parts with Python and AI.
            </p>
          </Reveal>

          <Reveal delay={200} className="pf-hero-meta">
            <span>
              <MapPin size={13} /> Cairo, Egypt
            </span>
            <span>
              <GraduationCap size={13} /> Ain Shams University
            </span>
            <span>
              <ShieldCheck size={13} /> CCNA · eJPT · CyberOps
            </span>
          </Reveal>

          <Reveal delay={260} className="pf-hero-actions">
            <a className="button" href="#projects">
              View my work <ArrowDown size={14} />
            </a>
            <a className="button button-ghost" href={RESUME} download>
              <Download size={14} /> Download résumé
            </a>
          </Reveal>

          <Reveal delay={320} className="pf-hero-stats">
            {heroStats.map(({ icon: Icon, value, suffix, label }) => (
              <div className="pf-stat" key={label}>
                <span className="pf-stat-icon">
                  <Icon size={15} />
                </span>
                <span className="pf-stat-value">
                  <CountUp value={value} suffix={suffix} />
                </span>
                <span className="pf-stat-label">{label}</span>
              </div>
            ))}
          </Reveal>

          <Reveal delay={360}>
            <SocialLinks className="pf-hero-socials" />
          </Reveal>
        </div>

        <Reveal delay={180} className="pf-hero-visual">
          <div
            className="pf-portrait-card"
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ transform: `rotateX(${(-tilt.y * 7).toFixed(2)}deg) rotateY(${(tilt.x * 9).toFixed(2)}deg)` }}
          >
            <div className="pf-portrait-glow" aria-hidden="true" />
            <div className="pf-portrait-ring" aria-hidden="true" />
            <div className="pf-portrait-frame">
              <img src={`${import.meta.env.BASE_URL}profile-portrait.jpg`} alt="Kareem Mousa Mahmoud" />
            </div>

            <div className="pf-float-card pf-float-a">
              <span className="pf-float-icon">
                <Trophy size={15} />
              </span>
              <span>
                <strong>eJPT v2</strong>
                <small>Certified</small>
              </span>
            </div>
            <div className="pf-float-card pf-float-b">
              <span className="pf-float-icon pf-float-cyan">
                <Zap size={15} />
              </span>
              <span>
                <strong>23 rules</strong>
                <small>MITRE ATT&amp;CK</small>
              </span>
            </div>
            <div className="pf-float-badge">
              <span className="pf-pulse" aria-hidden="true" /> Available for full-time
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  const facts: { label: string; value: string; icon: LucideIcon }[] = [
    { label: 'Currently', value: 'SecOps Intern at NTI', icon: Briefcase },
    { label: 'Education', value: 'B.Sc. Electrical Engineering · Computer & Systems', icon: GraduationCap },
    { label: 'Focus', value: 'SOC · Red team · AI automation', icon: Target },
    { label: 'Based in', value: 'Cairo, Egypt · remote-friendly', icon: MapPin },
  ];

  return (
    <section id="about" className="pf-section">
      <div className="pf-container">
        <div className="pf-about-grid">
          <div>
            <SectionHead
              align="left"
              eyebrow="About me"
              icon={Sparkles}
              title={
                <>
                  Security work,
                  <br />
                  done properly.
                </>
              }
              lede="I am a security analyst working across defensive and offensive security — threat hunting and incident response on one side, penetration testing on the other — with a focus on AI-driven automation."
            />
            <div className="pf-about-copy">
              <p>
                I hold a B.Sc. in Electrical Engineering, Computer &amp; Systems from Ain Shams
                University, and I am currently in the SecOps: Threat Hunting &amp; Incident Response
                program at the National Telecommunication Institute. My background spans SOC
                operations, infrastructure security, and penetration testing, and I enjoy building
                Python-based automation — including AI-driven bug-bounty and threat-hunting
                frameworks — to accelerate discovery and triage.
              </p>
              <p>
                I document as I test. A finding is only useful when another engineer can reproduce
                it, understand why it matters, and fix it without guessing. That is the standard I
                hold my own work to.
              </p>
            </div>
            <ul className="pf-focus-list">
              {focusAreas.map(({ title, description, icon: Icon }) => (
                <li key={title}>
                  <span className="pf-icon-box">
                    <Icon size={18} />
                  </span>
                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal delay={120} className="pf-about-side">
            <div className="pf-fact-grid">
              {facts.map(({ label, value, icon: Icon }) => (
                <div className="pf-fact-card" key={label}>
                  <span className="pf-fact-label">
                    <Icon size={13} /> {label}
                  </span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="pf-education-card">
              <span className="pf-icon-box">
                <GraduationCap size={20} />
              </span>
              <div>
                <small>B.Sc. Electrical Engineering · Computer &amp; Systems Major</small>
                <strong>Faculty of Engineering — Ain Shams University</strong>
                <span>Graduated Jun 2026</span>
              </div>
            </div>

            <div className="pf-availability-card">
              <span className="pf-status-pill">
                <span className="pf-pulse" aria-hidden="true" /> Open to opportunities
              </span>
              <strong>Full-time · Cairo or remote</strong>
              <p>Available for junior security analyst, SOC analyst, penetration testing, and application security roles.</p>
              <a className="button button-full" href={`mailto:${EMAIL}?subject=Security%20role%20opportunity`}>
                Start a conversation <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="pf-approach">
          <div className="pf-approach-head">
            <h3>How I work</h3>
            <span>Method over noise</span>
          </div>
          <div className="pf-approach-grid">
            {approach.map(([number, title, description]) => (
              <div className="pf-approach-item" key={number}>
                <span className="pf-approach-number">{number}</span>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const categories = useMemo(() => ['All', ...Array.from(new Set(skills.map((skill) => skill.category)))], []);
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? skills : skills.filter((skill) => skill.category === active);

  return (
    <section id="skills" className="pf-section pf-section-alt">
      <div className="pf-container">
        <SectionHead
          eyebrow="Capabilities"
          icon={Layers}
          title="Security skills, proven in practice."
          lede="A working toolkit built through structured labs, a home-range, and real attack-and-fix loops — grouped by where the work happens."
        />

        <div className="pf-filter-bar" role="tablist" aria-label="Filter skills">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active === category}
              className={`pf-filter-chip ${active === category ? 'is-active' : ''}`}
              onClick={() => setActive(category)}
            >
              {category}
              {category === 'All' ? <span className="pf-filter-count">{skills.length}</span> : null}
            </button>
          ))}
        </div>

        <div className="pf-skill-grid">
          {visible.map(({ title, category, description, items, icon: Icon }, index) => (
            <Reveal as="article" className="pf-skill-card" delay={index * 45} key={title}>
              <div className="pf-skill-top">
                <span className="pf-icon-box">
                  <Icon size={19} />
                </span>
                <span className="pf-chip">{category}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="pf-check-list">
                {items.map((item) => (
                  <li key={item}>
                    <Check size={13} /> {item}
                  </li>
                ))}
              </ul>
              <div className="pf-skill-foot">
                <span>{items.length} core capabilities</span>
                <span className="pf-mini-status">
                  <ShieldCheck size={12} /> Hands-on
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="pf-section">
      <div className="pf-container">
        <SectionHead
          eyebrow="Experience"
          icon={Briefcase}
          title="Where I have done the work."
          lede="Hands-on security work across an internship, a graduation project, and a self-directed practice that never really stops."
        />

        <div className="pf-timeline">
          {experience.map((item, index) => (
            <Reveal as="article" className="pf-timeline-item" delay={index * 80} key={item.role}>
              <span className="pf-timeline-dot" aria-hidden="true" />
              <div className="pf-timeline-card">
                <div className="pf-timeline-top">
                  <span className="pf-chip">{item.period}</span>
                  <span className="pf-timeline-loc">
                    <MapPin size={12} /> {item.location}
                  </span>
                </div>
                <h3>{item.role}</h3>
                <p className="pf-timeline-org">{item.company}</p>
                <ul className="pf-dot-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function buildScanLines(target: string, profile: string) {
  const host = target.trim().slice(0, 50) || '10.10.14.22';
  const flag = profile === 'quick' ? '-sV -T4' : profile === 'web' ? '-sV -p 80,443,8080,8443' : '-sV -sC --top-ports 1000';
  const quick = [
    '22/tcp   open  ssh         OpenSSH 9.6p1',
    '80/tcp   open  http        nginx 1.24.0',
    '443/tcp  open  ssl/http    nginx 1.24.0',
  ];
  const standard = [...quick, '445/tcp  open  microsoft-ds Samba smbd 4.6.3'];
  const web = [
    '80/tcp   open  http        nginx 1.24.0',
    '443/tcp  open  ssl/http    nginx 1.24.0',
    '8080/tcp open  http-proxy  Jetty 11.0.18',
    '8443/tcp open  ssl/http    Jetty 11.0.18',
  ];
  const ports = profile === 'quick' ? quick : profile === 'web' ? web : standard;

  return [
    `$ nmap ${flag} ${host}`,
    'Starting Nmap 7.95 ( https://nmap.org ) at 2026-06-04 21:18 EET',
    `Nmap scan report for ${host}`,
    'Host is up (0.0012s latency).',
    '',
    'PORT     STATE SERVICE     VERSION',
    ...ports,
    '',
    'Service detection performed.',
    'Nmap done: 1 IP address (1 host up) scanned in 11.7 seconds',
    '',
    '[simulation] 2 quick wins flagged · 1 auth-bypass candidate · report draft ready',
  ];
}

function ScanDemo() {
  const [target, setTarget] = useState('10.10.14.22');
  const [profile, setProfile] = useState('standard');
  const [lines, setLines] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const node = outputRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  const run = () => {
    clearTimers();
    const sequence = buildScanLines(target, profile);
    setLines([]);
    setDone(false);
    setRunning(true);
    sequence.forEach((line, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setLines((previous) => [...previous, line]);
          if (index === sequence.length - 1) {
            setRunning(false);
            setDone(true);
          }
        }, 220 + index * 260),
      );
    });
  };

  return (
    <div className="pf-terminal">
      <div className="pf-terminal-bar">
        <span className="pf-terminal-dots" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span className="pf-terminal-title">recon-sim</span>
        <span className="pf-terminal-tag">Simulated</span>
      </div>

      <div className="pf-terminal-controls">
        <label>
          <span>Target</span>
          <input
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            spellCheck={false}
            maxLength={50}
            aria-label="Target host"
          />
        </label>
        <label>
          <span>Profile</span>
          <select value={profile} onChange={(event) => setProfile(event.target.value)} aria-label="Scan profile">
            <option value="quick">Quick</option>
            <option value="standard">Standard</option>
            <option value="web">Web ports</option>
          </select>
        </label>
        <button type="button" className="pf-scan-run" onClick={run} disabled={running}>
          {running ? (
            <>
              <span className="pf-spinner" aria-hidden="true" /> Scanning…
            </>
          ) : (
            <>
              <Play size={13} /> {done ? 'Run again' : 'Run scan'}
            </>
          )}
        </button>
      </div>

      <div className="pf-terminal-output" ref={outputRef} aria-live="polite">
        {lines.length === 0 && !running ? (
          <p className="pf-terminal-idle">
            Press <strong>Run scan</strong> to watch a sample enumeration against a fictional host.
          </p>
        ) : null}
        {lines.map((line, index) =>
          line === '' ? (
            <br key={`blank-${index}`} />
          ) : (
            <p
              key={`${line}-${index}`}
              className={
                line.startsWith('$')
                  ? 'is-cmd'
                  : line.startsWith('[simulation]')
                    ? 'is-summary'
                    : line.startsWith('Nmap done')
                      ? 'is-done'
                      : undefined
              }
            >
              {line}
            </p>
          ),
        )}
        {running ? <p className="pf-terminal-cursor">▍</p> : null}
      </div>

      <p className="pf-terminal-note">
        <Lock size={11} /> Simulated output for demonstration — no traffic leaves your browser.
      </p>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="pf-section pf-section-alt">
      <div className="pf-container">
        <SectionHead
          eyebrow="Selected work"
          icon={Layers}
          title="Proof, not theatre."
          lede="Four examples of how I approach a target: enumerate deeply, prove the finding, and leave the team with a clear remediation path."
        />

        <div className="pf-project-list">
          {projects.map((project) => (
            <Reveal as="article" className="pf-project-card" key={project.number}>
              <div className="pf-project-head">
                <div className="pf-project-tags">
                  <span className="pf-chip">{project.tag}</span>
                </div>
                <div className="pf-project-result">
                  <strong>{project.result}</strong>
                  <span>{project.resultLabel}</span>
                </div>
              </div>

              <div className="pf-project-title">
                <span className="pf-project-icon">
                  <project.icon size={24} />
                </span>
                <h3>{project.title}</h3>
              </div>

              <p className="pf-project-desc">{project.description}</p>

              <div className="pf-pillars">
                {project.pillars.map((pillar, index) => (
                  <div className="pf-pillar" key={pillar.title}>
                    <span className="pf-pillar-num">{`0${index + 1}`}</span>
                    <div>
                      <h4>{pillar.title}</h4>
                      <p>{pillar.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {project.demo ? <ScanDemo /> : null}

              <div className="pf-project-foot">
                <div className="pf-tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="pf-project-links">
                  {project.repo ? (
                    <a className="text-link" href={project.repo} target="_blank" rel="noopener">
                      View repository <ArrowUpRight size={13} />
                    </a>
                  ) : null}
                  <a
                    className="text-link"
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${project.title} — case study request`)}`}
                  >
                    Request the full case study <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="certifications" className="pf-section">
      <div className="pf-container">
        <SectionHead
          eyebrow="Training & courses"
          icon={Award}
          title="Verified training."
          lede="Certifications and structured paths across networking, Linux, offensive and defensive security, and web application security. Tap a card to see the focus areas."
        />

        <div className="pf-cert-grid">
          {certifications.map(({ name, issuer, area, icon: Icon, topics, link }, index) => {
            const expanded = open === name;
            return (
              <Reveal as="article" className={`pf-cert-card ${expanded ? 'is-open' : ''}`} delay={index * 40} key={name}>
                <div className="pf-cert-top">
                  <span className="pf-icon-box">
                    <Icon size={19} />
                  </span>
                  <span className="pf-chip">{area}</span>
                </div>
                <h3>{name}</h3>
                <p className="pf-cert-issuer">{issuer}</p>
                <div className="pf-cert-foot">
                  <span className="pf-mini-status">
                    <CheckCircle2 size={12} /> Completed
                  </span>
                  <button
                    type="button"
                    className="pf-cert-toggle"
                    aria-expanded={expanded}
                    aria-controls={`cert-${index}`}
                    onClick={() => setOpen(expanded ? null : name)}
                  >
                    {expanded ? 'Hide focus' : 'View focus'} <ChevronDown size={13} />
                  </button>
                </div>
                <div className="pf-cert-details" id={`cert-${index}`} hidden={!expanded}>
                  <ul>
                    {topics.map((topic) => (
                      <li key={topic}>
                        <Check size={12} /> {topic}
                      </li>
                    ))}
                  </ul>
                  {link ? (
                    <a className="pf-cert-verify" href={link} target="_blank" rel="noopener noreferrer">
                      Verify certificate <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <small>Verification available on request.</small>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="pf-inline-cta">
          <div>
            <Award size={18} />
            <span>
              <strong>Certificates.</strong> Browse the certificates and their scanned copies in one
              place.
            </span>
          </div>
          <a className="button" href="#/certificates">
            View certificates <ArrowRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const update = (field: keyof typeof form, value: string) => setForm((previous) => ({ ...previous, [field]: value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name.trim() || 'a visitor'}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const links: { label: string; value: string; href: string; icon: ComponentType<{ size?: number }> }[] = [
    { label: 'Phone', value: PHONE, href: 'tel:+201124316703', icon: Phone },
    { label: 'LinkedIn', value: 'in/kareemousa', href: LINKEDIN, icon: Linkedin },
    { label: 'GitHub', value: 'koloyakareem', href: GITHUB, icon: Github },
    { label: 'TryHackMe', value: 'koloyakareem17', href: TRYHACKME, icon: TryHackMeIcon },
  ];

  return (
    <section id="contact" className="pf-section pf-section-alt">
      <div className="pf-container">
        <SectionHead
          eyebrow="Contact"
          icon={Mail}
          title="Let's secure something."
          lede="I am looking for my first full-time security role. If your team needs someone who can test carefully, document clearly, and communicate with developers, let's talk."
        />

        <div className="pf-contact-grid">
          <Reveal className="pf-contact-form-card">
            <form onSubmit={onSubmit}>
              <div className="pf-field-row">
                <label className="pf-field">
                  <span>Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label className="pf-field">
                  <span>Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </label>
              </div>

              <label className="pf-field">
                <span>Subject</span>
                <input
                  value={form.subject}
                  onChange={(event) => update('subject', event.target.value)}
                  placeholder="Role opportunity · question · collaboration"
                />
              </label>

              <label className="pf-field">
                <span>Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  placeholder="Tell me about the team, the role, or the problem you want tested."
                />
              </label>

              <button type="submit" className="button button-full">
                Send message <ArrowUpRight size={14} />
              </button>

              <p className="pf-form-status" aria-live="polite">
                {status === 'sent'
                  ? 'Your email client should open with the message ready to send. If it does not, email me directly.'
                  : 'This form opens your email client — no data is stored on this site.'}
              </p>
            </form>
          </Reveal>

          <Reveal delay={100} className="pf-contact-side">
            <div className="pf-contact-card">
              <span className="pf-icon-box">
                <Mail size={18} />
              </span>
              <div>
                <small>Email</small>
                <strong>{EMAIL}</strong>
              </div>
              <button type="button" className="pf-copy-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            {links.map(({ label, value, href, icon: Icon }) => (
              <a
                className="pf-contact-card"
                href={href}
                key={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener' : undefined}
              >
                <span className="pf-icon-box">
                  <Icon size={18} />
                </span>
                <div>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
                <ArrowUpRight size={14} className="pf-contact-arrow" />
              </a>
            ))}

            <div className="pf-availability-card">
              <span className="pf-status-pill">
                <span className="pf-pulse" aria-hidden="true" /> Open to opportunities
              </span>
              <strong>Full-time · Cairo or remote</strong>
              <p>Available for junior security analyst, SOC analyst, penetration testing, and application security roles.</p>
              <a className="button button-full" href={RESUME} download>
                <Download size={14} /> Download résumé
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-grid">
        <div className="pf-footer-brand">
          <a className="pf-brand" href="#home">
            <span className="pf-brand-mark">KM</span>
            <span className="pf-brand-copy">
              <strong>Kareem Mousa</strong>
              <small>Security analyst</small>
            </span>
          </a>
          <p>Built for the work behind the finding.</p>
          <SocialLinks />
        </div>

        <div className="pf-footer-links">
          <span>Explore</span>
          {navItems.slice(0, 4).map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="pf-footer-links">
          <span>More</span>
          {navItems.slice(4).map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
          <a href={NOTES} target="_blank" rel="noopener">
            Notes
          </a>
          <a href={RESUME} download>
            Résumé
          </a>
        </div>

        <div className="pf-footer-contact">
          <span>Get in touch</span>
          <a href={`mailto:${EMAIL}`}>
            <Mail size={13} /> {EMAIL}
          </a>
          <a href="tel:+201124316703">
            <Phone size={13} /> {PHONE}
          </a>
          <a href={TRYHACKME} target="_blank" rel="noopener">
            <TryHackMeIcon size={13} /> TryHackMe · koloyakareem17
          </a>
          <span className="pf-footer-loc">
            <MapPin size={13} /> Cairo, Egypt
          </span>
        </div>
      </div>

      <div className="pf-container pf-footer-bottom">
        <span>© 2026 Kareem Mousa Mahmoud</span>
        <span>Security analyst · Penetration tester</span>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`pf-backtop ${visible ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={17} />
    </button>
  );
}

export function PortfolioSite() {
  const active = useScrollSpy(NAV_IDS);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (!hash || hash.startsWith('blog/') || !NAV_IDS.includes(hash)) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="pf-site">
      <ScrollProgress />
      <Spotlight />
      <SiteNav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
