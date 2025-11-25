import { http } from '@/utils/HttpClient';
import type { ApiResponse, EmailMarkup, EmailMarkupFormData } from '@/types';

/**
 * Get all email markups
 * @returns API response with email markups list
 */
export const getEmailMarkups = async (): Promise<ApiResponse<EmailMarkup[]>> => {
  const response = await http.get<ApiResponse<EmailMarkup[]>>('Markup/List');
  return response;
};

/**
 * Get email markup by ID
 * @param id Email markup ID
 * @returns API response with email markup data
 */
export const getEmailMarkupById = async (id: number): Promise<ApiResponse<EmailMarkup>> => {
  const response = await http.get<ApiResponse<EmailMarkup>>('Markup/Id', {
    params: { id },
  });
  return response;
};

/**
 * Add new email markup
 * @param data Email markup data
 * @returns API response with success message
 */
export const addEmailMarkup = async (data: EmailMarkupFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('Markup/Add', data);
  return response;
};

/**
 * Update existing email markup
 * @param data Email markup data
 * @returns API response with success message
 */
export const updateEmailMarkup = async (data: EmailMarkupFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('Markup/Update', data);
  return response;
};

/**
 * Get markups by project ID
 * @param projectId Project ID
 * @returns API response with markups list
 */
export const getMarkupsByProjectId = async (projectId: number): Promise<ApiResponse<EmailMarkup[]>> => {
  const response = await http.get<ApiResponse<EmailMarkup[]>>('Markup/GetByProjectId', {
    params: { projectId },
  });
  return response;
};
