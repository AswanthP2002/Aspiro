import { inject, injectable } from 'tsyringe';
import IAdminLoadDashboardChartData from '../../interfaces/usecases/admin/IAdminLoadDashboardChart.usecase';
import IUserRepository from '../../../domain/interfaces/IUserRepo';
import AdminDashboardChartDataRequestDTO, {
  AdminDashboardChartDataResponseDTO,
} from '../../DTOs/admin/AdminDashboardChartData.dto';
import { AdminDashboardChartData } from '../../../domain/entities/admin/DashboardData.entity';

@injectable()
export default class AdminLoadDashboardChartData implements IAdminLoadDashboardChartData {
  constructor(@inject('IUserRepository') private _userRepo: IUserRepository) {}

  async execute(
    dto: AdminDashboardChartDataRequestDTO
  ): Promise<AdminDashboardChartDataResponseDTO[] | null> {
    const { range } = dto;

    const result = await this._userRepo.getUsersChartActivityData(range);

    if (result?.length) {
      const dto: AdminDashboardChartDataResponseDTO[] = [];
      result.forEach((data: AdminDashboardChartData) => {
        dto.push(data as AdminDashboardChartDataResponseDTO);
      });

      return dto;
    } else {
      return null;
    }
  }
}
