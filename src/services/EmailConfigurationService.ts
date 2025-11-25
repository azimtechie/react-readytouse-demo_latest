import { http } from '@/utils/HttpClient';
import type { ApiResponse, EmailConfiguration, EmailConfigurationFormData } from '@/types';

/**
 * Get all email configurations
 * @returns API response with email configurations list
 */
export const getEmailConfigurations = async (): Promise<ApiResponse<EmailConfiguration[]>> => {
  const response = await http.get<ApiResponse<EmailConfiguration[]>>('EmailConfiguration/List');
  return response;
};

/**
 * Get email configuration by ID
 * @param id Email configuration ID
 * @returns API response with email configuration data
 */
export const getEmailConfigurationById = async (id: number): Promise<ApiResponse<EmailConfiguration>> => {
  const response = await http.get<ApiResponse<EmailConfiguration>>('EmailConfiguration/Id', {
    params: { id },
  });
  return response;
};

/**
 * Add new email configuration
 * @param data Email configuration data
 * @returns API response with success message
 */
export const addEmailConfiguration = async (data: EmailConfigurationFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('EmailConfiguration/Add', data);
  return response;
};

/**
 * Update existing email configuration
 * @param data Email configuration data
 * @returns API response with success message
 */
export const updateEmailConfiguration = async (data: EmailConfigurationFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('EmailConfiguration/Update', data);
  return response;
};

/**
 * Validate email configuration
 * @param data Email configuration data
 * @returns API response with success message
 */
export const validateEmailConfiguration = async (data: EmailConfigurationFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('EmailConfiguration/Validation', data);
  return response;
};
