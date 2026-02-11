export interface JobFeedItem {
  title: string;
  id?: string;
  link: string;
  pubDate: string;

  guid?: {
    _: string;
    isPermaLink?: string;
  };

  description?: string;
  'content:encoded'?: string;

  'media:content'?: {
    url?: string;
    medium?: string;
  };

  'job_listing:location'?: string;
  'job_listing:job_type'?: string;
  'job_listing:company'?: string;
}
