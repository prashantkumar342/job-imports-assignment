export interface ImportLogEntity {
  _id: string;
  fileName: string;
  totalFetched: number;
  totalImported: number;
  newJobs: number;
  updatedJobs: number;
  failedJobs: number;
  failedReasons: string[];
  createdAt: Date;
  updatedAt: Date;
}
