import { http } from '@/utils/HttpClient';
import type { ApiResponse } from '@/types';
import type { EmailServiceMonitoringRequest, EmailServiceMonitoringResponse } from '@/types/emailServiceMonitor';

/**
 * Get email service monitoring logs
 * @param request Filter criteria
 * @returns API response with monitoring logs
 */
export const getEmailServiceMonitoringLogs = async (request: EmailServiceMonitoringRequest): Promise<ApiResponse<EmailServiceMonitoringResponse[]>> => {
  const response = await http.post<ApiResponse<EmailServiceMonitoringResponse[]>>('Dashboard/GetEmailServiceMonitoringResponse', request);
  return response;
};
