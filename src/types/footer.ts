export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocial {
  label: string;
  href: string;
}

export interface FooterData {
  companyLinks: FooterLink[];
  serviceLinks: FooterLink[];
  therapistLinks: FooterLink[];
  socialLinks: FooterSocial[];

  newsletterTitle: string;
  newsletterDescription: string;

  copyright: string;

  legalLinks: FooterLink[];
}