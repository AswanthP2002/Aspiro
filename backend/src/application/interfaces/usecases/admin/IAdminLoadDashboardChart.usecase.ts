import AdminDashboardChartDataRequestDTO, {
  AdminDashboardChartDataResponseDTO,
} from '../../../DTOs/admin/AdminDashboardChartData.dto';

export default interface IAdminLoadDashboardChartData {
  execute(
    dto: AdminDashboardChartDataRequestDTO
  ): Promise<AdminDashboardChartDataResponseDTO[] | null>;
}
