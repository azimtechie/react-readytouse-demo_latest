import { http } from '@/utils/HttpClient';
import type { ApiResponse } from '@/types';
import type { Project, ProjectFormData } from '@/types/project';
import type { Customer } from '@/types/customer';

/**
 * Get all projects
 * @returns API response with projects list
 */
export const getProjects = async (): Promise<ApiResponse<Project[]>> => {
  const response = await http.get<ApiResponse<Project[]>>('Project/List');
  return response;
};

/**
 * Get project by ID
 * @param id Project ID
 * @returns API response with project data
 */
export const getProjectById = async (id: number): Promise<ApiResponse<Project>> => {
  const response = await http.get<ApiResponse<Project>>('Project/Id', {
    params: { id },
  });
  return response;
};

/**
 * Add new project
 * @param projectData Project data
 * @returns API response with success message
 */
export const addProject = async (projectData: ProjectFormData): Promise<ApiResponse<string>> => {
  const payload = {
    id: 0,
    ...projectData,
  };
  const response = await http.post<ApiResponse<string>>('Project/Add', payload);
  return response;
};

/**
 * Update existing project
 * @param projectData Project data
 * @returns API response with success message
 */
export const updateProject = async (projectData: ProjectFormData): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('Project/Update', projectData);
  return response;
};

/**
 * Get customers by project ID
 * @param projectId Project ID
 * @returns API response with customers list
 */
export const getProjectCustomers = async (projectId: number): Promise<ApiResponse<Customer[]>> => {
  const response = await http.get<ApiResponse<Customer[]>>('Project/Customers', {
    params: { projectId },
  });
  return response;
};
