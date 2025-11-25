import { http } from '@/utils/HttpClient';
import type { ApiResponse } from '@/types';
import type { Customer, CustomerFormData } from '@/types/customer';

/**
 * Get all customers
 * @returns API response with customers list
 */
export const getCustomers = async (): Promise<ApiResponse<Customer[]>> => {
    const response = await http.get<ApiResponse<Customer[]>>('Customer/List');
    return response;
};

/**
 * Get customer by ID
 * @param id Customer ID
 * @returns API response with customer data
 * @param id
 */
export const getCustomerById = async (id: number): Promise<ApiResponse<Customer>> => {
    const response = await http.get<ApiResponse<Customer>>('Customer/Id', {
        params: { id },
    });
    return response;
};

/**
 * Add new customer
 * @param customerData Customer data
 * @param createdBy User ID of creator
 * @returns API response with success message
 */
export const addCustomer = async (customerData: CustomerFormData, createdBy: number): Promise<ApiResponse<string>> => {
    const payload = {
        id: 0,
        ...customerData,
        createdBy,
        updatedBy: 0,
    };
    const response = await http.post<ApiResponse<string>>('Customer/Add', payload);
    return response;
};

/**
 * Update existing customer
 * @param customerData Customer data
 * @param updatedBy User ID of updater
 * @returns API response with success message
 */
export const updateCustomer = async (customerData: CustomerFormData, updatedBy: number): Promise<ApiResponse<string>> => {
    const payload = {
        ...customerData,
        updatedBy,
    };
    const response = await http.post<ApiResponse<string>>('Customer/Update', payload);
    return response;
};
