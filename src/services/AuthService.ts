import { http } from '@/utils/HttpClient';
import type { ApiResponse, TokenRequest, LoginRequest, UserResponse, TokenResponse } from '@/types';

/**
 * Fetch authentication token from API
 * @param credentials Token request credentials
 * @returns Access token string
 */
export const fetchToken = async (credentials: TokenRequest): Promise<string> => {
  const response = await http.post<ApiResponse<TokenResponse>>('Token/Token', credentials);
  // Extract accessToken from ApiResponse<TokenResponse> structure
  return response.value.accessToken;
};

/**
 * Login user with email and password
 * @param loginData Login credentials
 * @returns API response with user data
 */
export const login = async (loginData: LoginRequest): Promise<ApiResponse<UserResponse>> => {
  const response = await http.post<ApiResponse<UserResponse>>('Account/Login', loginData);
  return response;
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  await http.get('Account/Logout');
};

/**
 * Get user by ID
 * @param id User ID
 * @returns API response with user data
 */
export const getUserById = async (id: number): Promise<ApiResponse<import('@/types').UpdateProfileRequest>> => {
  const response = await http.get<ApiResponse<import('@/types').UpdateProfileRequest>>(`Account/Id?id=${id}`);
  return response;
};

/**
 * Update user profile
 * @param profileData Profile update data
 * @returns API response
 */
export const updateProfile = async (profileData: import('@/types').UpdateProfileRequest): Promise<ApiResponse<UserResponse>> => {
  const response = await http.post<ApiResponse<UserResponse>>('Account/UpdateProfile', profileData);
  return response;
};
