
import axiosInstance from "./api/axiosInstance";

export interface Identity {
  id: string;
  provider: "entra" | "okta";
  tenantId: string;
  displayName: string;
  email: string;
  status: "active" | "disabled";
  riskLevel: "low" | "medium" | "high" | "critical";
  createdAt: string;
  updatedAt: string;
}

export interface CreateIdentityInput {
  id: string;
  provider: Identity["provider"];
  tenantId: string;
  displayName: string;
  email: string;
  status: Identity["status"];
  riskLevel: Identity["riskLevel"];
}

export type UpdateIdentityInput = Partial<
  Pick<
    Identity,
    "displayName" | "email" | "status" | "riskLevel"
  >
>;

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

interface IdentityListResponse extends ApiResponse<Identity[]> {
  count: number;
}

export async function getIdentities(): Promise<Identity[]> {
  const response =
    await axiosInstance.get<IdentityListResponse>("/identities");

  return response.data.data;
}

export async function createIdentity(
  identity: CreateIdentityInput
): Promise<Identity> {
  const response = await axiosInstance.post<ApiResponse<Identity>>(
    "/identities",
    identity
  );

  return response.data.data;
}

export async function updateIdentity(
  provider: Identity["provider"],
  id: string,
  updates: UpdateIdentityInput
): Promise<Identity> {
  const response = await axiosInstance.put<ApiResponse<Identity>>(
    `/identities/${provider}/${id}`,
    updates
  );

  return response.data.data;
}

export async function deleteIdentity(
  provider: Identity["provider"],
  id: string
): Promise<void> {
  await axiosInstance.delete(
    `/identities/${provider}/${id}`
  );
}
