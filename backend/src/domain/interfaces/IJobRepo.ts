import Job from '../entities/job/job.entity';
import JobAggregated from '../entities/job/jobAggregated.entity';
import IBaseRepo from './IBaseRepo';
import {
  AdminLoadJobsQuery,
  JobsQuery,
  LoadJobsAggregatedListForPublicQuery,
} from '../../application/queries/job/jobs.query';
import JobAggregatedData from '../entities/job/jobAggregatedData.entity';
import AdminJobAggregatedEntity from '../entities/job/adminJobAggregated.entity';
import JobListAggregatedForPublic from '../entities/job/jobListAggregatedForPublic.entity';
export interface SaveJob {
  acknowledged: boolean;
  insertedId: object;
}
export default interface IJobRepo extends IBaseRepo<Job> {
  getRecruiterJobsByRecruiterId(
    recruiterId: string,
    dbQuery: JobsQuery
  ): Promise<{ jobs: Job[]; totalPages: number; totalDocs: number; page: number } | null>;
  getJobs(dbQuery: JobsQuery): Promise<{
    jobs: JobAggregatedData[];
    totalPages: number;
    totalDocs: number;
    page: number;
  } | null>;
  searchJobsFromHome(search: string): Promise<JobAggregated[] | null>;
  getJobDetails(id: string): Promise<JobAggregated | null>;
  blockJob(id: string): Promise<boolean>;
  unblockJob(id: string): Promise<boolean>;
  rejectJob(id: string): Promise<boolean>;
  unrejectJob(id: string): Promise<boolean>;
  incraseApplicationCount(id: string): Promise<Job | null>;
  getRecruiterRecentJobs(
    recruiterId: string
  ): Promise<{ jobs: Job[]; totalPages: number; totalDocs: number; page: number } | null>;
  getJobsListForAdmin(
    query: AdminLoadJobsQuery
  ): Promise<{ jobs: AdminJobAggregatedEntity[]; totalPages: number } | null>;
  getJobDetailsForAdmin(jobId: string): Promise<AdminJobAggregatedEntity | null>;
  getJobListForPublic(
    query: LoadJobsAggregatedListForPublicQuery
  ): Promise<{ jobs: JobListAggregatedForPublic[]; totalPages: number } | null>;
  getRecommendedJobs(query: string): Promise<JobAggregated[] | null>;
  hideSingleJob(jobId: string): Promise<Job | null>;
  hideJobsByRecruiterUserId(id: string): Promise<void>;
  unHideJobsByRecruiterUserId(id: string): Promise<void>;
  getNewJobPostingWithGrowth(): Promise<{
    jobs: number;
    growth: { thisMonth: number; lastMonth: number };
  } | null>;
  getActiveJobsCount(): Promise<{ count: number } | null>;
  getJobsByTitleAndOpenings(): Promise<{ jobTitle: string; openings: number }[] | null>;
  getJobsPast24Hours(): Promise<{ count: number }>;
  // getRecruiterJobsByRecruiterIdTemp(recruiterId: string): Promise<Job[] | null>;
}
