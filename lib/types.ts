export type SiteConfig = {
  avatar?: string;
  siteUrl: string;
  siteName: string;
  siteDescription: string;
  siteThumbnail: string;
  social?: {
    github?: string;
    linkedin?: string;
  };
};

export type MDXFrontMatter = {
  slug: string;
  title: string;
  description?: string;
  subtitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  date: string;
  tags?: Array<string>;
  published?: boolean;
};
