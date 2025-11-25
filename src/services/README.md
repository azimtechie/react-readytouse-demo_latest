# Services Directory

This directory contains all API service modules that interact with the backend API.

## Structure

All services follow a consistent pattern based on the `AuthService` and `ProjectService` examples.

## Service Pattern

Each service module should:

1. **Import the HTTP client**: `import { http } from '@/utils/HttpClient';`
2. **Import types**: Use type-only imports: `import type { ... } from '@/types';`
3. **Export async functions**: Each function represents an API endpoint
4. **Use ApiResponse wrapper**: All responses follow `ApiResponse<T>` pattern
5. **Handle errors**: Let the HttpClient interceptors handle auth errors

## Example Service Template

```typescript
import { http } from '@/utils/HttpClient';
import type { ApiResponse } from '@/types';
import type { YourType } from '@/types/yourType';

/**
 * Get all items
 * @returns API response with items list
 */
export const getItems = async (): Promise<ApiResponse<YourType[]>> => {
  const response = await http.get<ApiResponse<YourType[]>>('Controller/GetItems');
  return response;
};

/**
 * Get item by ID
 * @param id Item ID
 * @returns API response with item data
 */
export const getItemById = async (id: number): Promise<ApiResponse<YourType>> => {
  const response = await http.get<ApiResponse<YourType>>('Controller/GetItemById', {
    params: { id },
  });
  return response;
};

/**
 * Add new item
 * @param data Item data
 * @returns API response with success message
 */
export const addItem = async (data: Partial<YourType>): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('Controller/AddItem', data);
  return response;
};

/**
 * Update existing item
 * @param data Item data
 * @returns API response with success message
 */
export const updateItem = async (data: YourType): Promise<ApiResponse<string>> => {
  const response = await http.post<ApiResponse<string>>('Controller/UpdateItem', data);
  return response;
};

/**
 * Delete item
 * @param id Item ID
 * @returns API response with success message
 */
export const deleteItem = async (id: number): Promise<ApiResponse<string>> => {
  const response = await http.get<ApiResponse<string>>('Controller/DeleteItem', {
    params: { id },
  });
  return response;
};
```

## Available Services

- **AuthService**: Authentication (Token, Login, Logout)
- **ProjectService**: Project CRUD operations

## Usage in Components

```typescript
import { getProjects, addProject } from '@/services';

// In your component
const fetchData = async () => {
  try {
    const response = await getProjects();
    if (response.isSuccess) {
      setProjects(response.value);
    } else {
      message.error(response.errorMessageKey || 'Failed to fetch projects');
    }
  } catch (error) {
    message.error('An error occurred');
  }
};
```

## Authentication Flow

1. **Token API**: Called automatically by HttpClient interceptor when 401 error occurs
2. **Login API**: Called by AuthProvider's login function
3. **Token Storage**: Stored in `localStorage` as `AkkGlobal_token`
4. **User Data**: Stored in `localStorage` as `AkkGlobal_user`

## Error Handling

The HttpClient automatically:
- Adds authentication token to all requests
- Refreshes token on 401 errors
- Queues failed requests and retries after token refresh
- Handles CORS headers

## Best Practices

1. Always use type-only imports for TypeScript types
2. Document functions with JSDoc comments
3. Use descriptive function names
4. Handle API responses consistently
5. Export all service functions from `index.ts`
