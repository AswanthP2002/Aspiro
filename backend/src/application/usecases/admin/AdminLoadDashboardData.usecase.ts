import { inject, injectable } from 'tsyringe';
import IAdminLoadDashboardDataUsecase from '../../interfaces/usecases/admin/IAdminLoadDashboard.usecase';
import IUserRepository from '../../../domain/interfaces/IUserRepo';
import IJobRepo from '../../../domain/interfaces/IJobRepo';
import IRecruiterRepo from '../../../domain/interfaces/recruiter/IRecruiterRepo';
import AdminDashboardDataDTO from '../../DTOs/admin/AdminDashboardData.dto';

@injectable()
export default class AdminLoadDashboardDataUsecase implements IAdminLoadDashboardDataUsecase {
  constructor(
    @inject('IUserRepository') private _userRepo: IUserRepository,
    @inject('IJobRepository') private _jobRepo: IJobRepo,
    @inject('IRecruiterRepository') private _recrutierRepo: IRecruiterRepo
  ) {}

  async execute(): Promise<AdminDashboardDataDTO> {
    const activeUsersCount = await this._userRepo.getActiveUsersCount();
    const newJobsCount = await this._jobRepo.getJobsPast24Hours();
    const pendingRecruitersCount = await this._recrutierRepo.getPendingRecruitersCount();

    return {
      overview: {
        newJobs: newJobsCount.count,
        totalActiveUsers: activeUsersCount.count,
        pendingVerification: pendingRecruitersCount.count,
      },
    };
  }
}
