

import axiosInstance from "./api/axiosInstance";

export interface Integration {
  id: string;
  provider: "entra" | "okta";
  tenantId: string;
  displayName: string;
  status: "connected" | "disconnected" | "error";
  createdAt: string;
  updatedAt: string;
}

export interface CreateIntegrationInput {
  id: string;
  provider: Integration["provider"];
  tenantId: string;
  displayName: string;
  status?: Integration["status"];
}

export type UpdateIntegrationInput = Partial<
  Pick<Integration, "displayName" | "status">
>;

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

interface IntegrationListResponse extends ApiResponse<Integration[]> {
  count: number;
}

export async function getIntegrations(): Promise<Integration[]> {
  const response =
    await axiosInstance.get<IntegrationListResponse>("/integrations");

  return response.data.data;
}

export async function createIntegration(
  integration: CreateIntegrationInput
): Promise<Integration> {
  const response = await axiosInstance.post<ApiResponse<Integration>>(
    "/integrations",
    integration
  );

  return response.data.data;
}

export async function updateIntegration(
  tenantId: string,
  id: string,
  updates: UpdateIntegrationInput
): Promise<Integration> {
  const response = await axiosInstance.put<ApiResponse<Integration>>(
    `/integrations/${tenantId}/${id}`,
    updates
  );

  return response.data.data;
}

export async function deleteIntegration(
  tenantId: string,
  id: string
): Promise<void> {
  await axiosInstance.delete(
    `/integrations/${tenantId}/${id}`
  );
}
