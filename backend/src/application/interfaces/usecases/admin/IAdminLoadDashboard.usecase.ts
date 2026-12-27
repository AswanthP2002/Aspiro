import AdminDashboardDataDTO from '../../../DTOs/admin/AdminDashboardData.dto';

export default interface IAdminLoadDashboardDataUsecase {
  execute(): Promise<AdminDashboardDataDTO>;
}
