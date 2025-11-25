import { http } from '@/utils/HttpClient';
import type { DashboardResponse } from '@/types';

/**
 * Get dashboard data for a specific user
 * @param userId User ID
 * @returns API response with dashboard data
 */
export const getDashboard = async (userId: number): Promise<DashboardResponse> => {
  const response = await http.get<DashboardResponse>(`Dashboard/GetDashboard/${userId}`);
  return response;
};
