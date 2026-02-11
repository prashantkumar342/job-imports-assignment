import { JobFeedItem } from 'src/modules/jobs/types/job.types';

export interface JobFeedXML {
  rss?: {
    channel?: {
      item?: JobFeedItem | JobFeedItem[];
    };
  };
}
