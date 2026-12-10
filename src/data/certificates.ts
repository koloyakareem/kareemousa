export type CertificateFile = {
  name: string;
  issuer: string;
  date: string;
  selfStudy: boolean;
  pdf?: string;
  thumb?: string;
};

export const certificateFiles: CertificateFile[] = [
  {
    name: 'Red Hat System Administration I',
    issuer: 'Red Hat',
    date: '2026-11-24',
    selfStudy: true,
    pdf: 'certifications-pdfs/red-hat-system-administration-i.pdf',
    thumb: 'certifications-pdfs/thumbs/red-hat-system-administration-i.webp',
  },
  {
    name: 'OWASP Top 10 (Web) 2021',
    issuer: 'ITI Mahara-Tech',
    date: '2026-09-14',
    selfStudy: true,
    pdf: 'certifications-pdfs/owasp-top-10-web-2021.pdf',
    thumb: 'certifications-pdfs/thumbs/owasp-top-10-web-2021.webp',
  },
  {
    name: 'Introduction to Network Security',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-06',
    selfStudy: true,
    pdf: 'certifications-pdfs/introduction-to-network-security.pdf',
    thumb: 'certifications-pdfs/thumbs/introduction-to-network-security.webp',
  },
  {
    name: 'Cybersecurity for Beginners',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-06',
    selfStudy: true,
    pdf: 'certifications-pdfs/cybersecurity-for-beginners.pdf',
    thumb: 'certifications-pdfs/thumbs/cybersecurity-for-beginners.webp',
  },
  {
    name: 'Computer Networks Fundamentals',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-05',
    selfStudy: true,
    pdf: 'certifications-pdfs/computer-networks-fundamentals.pdf',
    thumb: 'certifications-pdfs/thumbs/computer-networks-fundamentals.webp',
  },
  {
    name: 'Practical Application of Computer Network Fundamentals',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-05',
    selfStudy: true,
    pdf: 'certifications-pdfs/practical-computer-network-fundamentals.pdf',
    thumb: 'certifications-pdfs/thumbs/practical-computer-network-fundamentals.webp',
  },
  {
    name: 'Python Programming Basics',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-05',
    selfStudy: true,
    pdf: 'certifications-pdfs/python-programming-basics.pdf',
    thumb: 'certifications-pdfs/thumbs/python-programming-basics.webp',
  },
  {
    name: 'Practical Ethical Hacking',
    issuer: 'ITI Mahara-Tech',
    date: '2026-08-04',
    selfStudy: true,
    pdf: 'certifications-pdfs/ethical-hacking.pdf',
    thumb: 'certifications-pdfs/thumbs/ethical-hacking.webp',
  },
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    date: '2026-07-16',
    selfStudy: true,
    pdf: 'certifications-pdfs/ccna-introduction-to-networks.pdf',
    thumb: 'certifications-pdfs/thumbs/ccna-introduction-to-networks.webp',
  },
  {
    name: 'Certified Cybersecurity Foundations (CORE)',
    issuer: 'Hackviser',
    date: '2026-07-13',
    selfStudy: true,
    pdf: 'certifications-pdfs/certified-cybersecurity-foundations-core.pdf',
    thumb: 'certifications-pdfs/thumbs/certified-cybersecurity-foundations-core.webp',
  },
  {
    name: 'Red Hat System Administration I',
    issuer: 'ITI Mahara-Tech',
    date: '2026-07-08',
    selfStudy: true,
    pdf: 'certifications-pdfs/red-hat-system-administration-i-mahara-tech.pdf',
    thumb: 'certifications-pdfs/thumbs/red-hat-system-administration-i-mahara-tech.webp',
  },
  {
    name: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '2025-10-20',
    selfStudy: true,
    pdf: 'certifications-pdfs/networking-basics.pdf',
    thumb: 'certifications-pdfs/thumbs/networking-basics.webp',
  },
  {
    name: 'Microsoft Cybersecurity Bootcamp',
    issuer: 'Sprints x Microsoft',
    date: '2025-08-15',
    selfStudy: true,
    pdf: 'certifications-pdfs/microsoft-cybersecurity-bootcamp.pdf',
    thumb: 'certifications-pdfs/thumbs/microsoft-cybersecurity-bootcamp.webp',
  },
];
