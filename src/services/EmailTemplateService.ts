import { http } from '@/utils/HttpClient';
import type { ApiResponse, EmailTemplate, EmailTemplateFormData } from '@/types';

/**
 * Get all email templates
 * @returns API response with email templates list
 */
export const getEmailTemplates = async (): Promise<ApiResponse<EmailTemplate[]>> => {
  const response = await http.get<ApiResponse<EmailTemplate[]>>('EmailTemplate/List');
  return response;
};

/**
 * Get email template by ID
 * @param id Email template ID
 * @returns API response with email template data
 */
export const getEmailTemplateById = async (id: number): Promise<ApiResponse<EmailTemplate>> => {
  const response = await http.get<ApiResponse<EmailTemplate>>('EmailTemplate/Id', {
    params: { id },
  });
  return response;
};

/**
 * Add new email template
 * @param data Email template data
 * @returns API response with success message
 */
export const addEmailTemplate = async (data: EmailTemplateFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('EmailTemplate/Add', data);
  return response;
};

/**
 * Update existing email template
 * @param data Email template data
 * @returns API response with success message
 */
export const updateEmailTemplate = async (data: EmailTemplateFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('EmailTemplate/Update', data);
  return response;
};
