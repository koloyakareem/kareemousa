export type CertificateFile = {
  name: string;
  issuer: string;
  selfStudy: boolean;
  pdf?: string;
};

export const certificateFiles: CertificateFile[] = [
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    selfStudy: true,
    pdf: 'certifications-pdfs/ccna-introduction-to-networks.pdf',
  },
  {
    name: 'Practical Ethical Hacking',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/ethical-hacking.pdf',
  },
  {
    name: 'Introduction to Network Security',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/introduction-to-network-security.pdf',
  },
  {
    name: 'Red Hat System Administration I',
    issuer: 'Red Hat',
    selfStudy: true,
    pdf: 'certifications-pdfs/red-hat-system-administration-i.pdf',
  },
  {
    name: 'OWASP Top 10 (Web) 2021',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/owasp-top-10-web-2021.pdf',
  },
  {
    name: 'Cybersecurity for Beginners',
    issuer: 'ITI Mahara-Tech',
    selfStudy: true,
    pdf: 'certifications-pdfs/cybersecurity-for-beginners.pdf',
  },
  {
    name: 'Microsoft Cybersecurity Bootcamp',
    issuer: 'Sprints x Microsoft',
    selfStudy: true,
    pdf: 'certifications-pdfs/microsoft-cybersecurity-bootcamp.pdf',
  },
  {
    name: 'eJPT v2',
    issuer: 'INE Security',
    selfStudy: true,
  },
];
