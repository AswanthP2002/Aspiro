export default interface AdminDashboardChartDataRequestDTO {
  range: string;
  isCustomeDateApplied: boolean;
  customeStart: string;
  customeEnd: string;
}

export interface AdminDashboardChartDataResponseDTO {
  date: Date;
  count: number;
}
