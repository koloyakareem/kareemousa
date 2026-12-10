export type CertificateFile = {
  name: string;
  issuer: string;
  selfStudy: boolean;
  pdf?: string;
  thumb?: string;
};

export const certificateFiles: CertificateFile[] = [
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    selfStudy: true,
    pdf: 'certifications-pdfs/ccna-introduction-to-networks.pdf',
    thumb: 'certifications-pdfs/thumbs/ccna-introduction-to-networks.webp',
  },
  {
    name: 'Practical Ethical Hacking',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/ethical-hacking.pdf',
    thumb: 'certifications-pdfs/thumbs/ethical-hacking.webp',
  },
  {
    name: 'Introduction to Network Security',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/introduction-to-network-security.pdf',
    thumb: 'certifications-pdfs/thumbs/introduction-to-network-security.webp',
  },
  {
    name: 'Red Hat System Administration I',
    issuer: 'Red Hat',
    selfStudy: true,
    pdf: 'certifications-pdfs/red-hat-system-administration-i.pdf',
    thumb: 'certifications-pdfs/thumbs/red-hat-system-administration-i.webp',
  },
  {
    name: 'OWASP Top 10 (Web) 2021',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/owasp-top-10-web-2021.pdf',
    thumb: 'certifications-pdfs/thumbs/owasp-top-10-web-2021.webp',
  },
  {
    name: 'Cybersecurity for Beginners',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/cybersecurity-for-beginners.pdf',
    thumb: 'certifications-pdfs/thumbs/cybersecurity-for-beginners.webp',
  },
  {
    name: 'Microsoft Cybersecurity Bootcamp',
    issuer: 'Sprints x Microsoft',
    selfStudy: true,
    pdf: 'certifications-pdfs/microsoft-cybersecurity-bootcamp.pdf',
    thumb: 'certifications-pdfs/thumbs/microsoft-cybersecurity-bootcamp.webp',
  },
  {
    name: 'eJPT v2',
    issuer: 'INE Security',
    selfStudy: true,
  },
  {
    name: 'Cisco Certified Cybersecurity Associate (CyberOps)',
    issuer: 'Cisco',
    selfStudy: true,
  },
  {
    name: 'Cybersecurity Path Completion',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
  },
];
