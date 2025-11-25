/**
 * Generic API response wrapper
 */
export interface ApiResponse<T> {
  value: T;
  isSuccess: boolean;
  errorMessageKey: string | null;
  exceptionInfo: string;
}

/**
 * Project data in user response
 */
export interface UserProject {
  projectId: number;
  projectName: string;
}

/**
 * Customer data in user response
 */
export interface UserCustomer {
  customerId: number;
  customerName: string;
}

/**
 * User data returned from login API
 */
export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  userTypeId: number;
  expiresIn: number;
  projects: UserProject[];
  customers: UserCustomer[];
}

/**
 * Token request payload
 */
export interface TokenRequest {
  username: string;
  password: string;
}

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Update profile request payload
 */
export interface UpdateProfileRequest {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password?: string;
  userTypeId: number;
  createdBy: number;
  updatedBy: number;
}
