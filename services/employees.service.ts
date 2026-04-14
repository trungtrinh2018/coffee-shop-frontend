import { apiClient } from "@/lib/axios";
import { ApiResponse, PaginatedResponse } from "@/types/api";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  positionId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const EmployeeService = {
  getAll: async (params?: Record<string, any>) => {
    // Make sure endpoints match your NestJS backend exactly
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<Employee>>
    >("/employees", { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Employee>>(
      `/employees/${id}`,
    );
    return response.data;
  },

  create: async (data: Omit<Employee, "id">) => {
    const response = await apiClient.post<ApiResponse<Employee>>(
      "/employees",
      data,
    );
    return response.data;
  },

  update: async (id: string, data: Partial<Employee>) => {
    const response = await apiClient.patch<ApiResponse<Employee>>(
      `/employees/${id}`,
      data,
    );
    return response.data;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<Employee>>(
      `/employees/${id}`,
    );
    return response.data;
  },
};
