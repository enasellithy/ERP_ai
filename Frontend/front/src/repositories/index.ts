import api from "@/api/client";
import {
  PaginatedResponse,
  User,
  Role,
  Permission,
  UserFormData,
  RoleFormData,
  PermissionFormData,
} from "@/types";

interface BaseRepository<T, TCreate, TUpdate> {
  index(params?: Record<string, string | number>): Promise<PaginatedResponse<T>>;
  store(data: TCreate): Promise<T>;
  show(id: number | string): Promise<T>;
  update(id: number | string, data: TUpdate): Promise<T>;
  destroy(id: number | string): Promise<void>;
  restore(id: number | string): Promise<T>;
  forceDelete(id: number | string): Promise<void>;
}

export class BaseRepositoryImpl<T, TCreate, TUpdate>
  implements BaseRepository<T, TCreate, TUpdate>
{
  protected endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  async index(params?: Record<string, string | number>): Promise<PaginatedResponse<T>> {
    const response = await api.get<PaginatedResponse<T>>(this.endpoint, { params });
    return response.data;
  }

  async store(data: TCreate): Promise<T> {
    const response = await api.post<T>(this.endpoint, data);
    return response.data;
  }

  async show(id: number | string): Promise<T> {
    const response = await api.get<T>(`${this.endpoint}/${id}`);
    return response.data;
  }

  async update(id: number | string, data: TUpdate): Promise<T> {
    const response = await api.put<T>(`${this.endpoint}/${id}`, data);
    return response.data;
  }

  async destroy(id: number | string): Promise<void> {
    await api.delete(`${this.endpoint}/${id}`);
  }

  async restore(id: number | string): Promise<T> {
    const response = await api.post<T>(`${this.endpoint}/${id}/restore`);
    return response.data;
  }

  async forceDelete(id: number | string): Promise<void> {
    await api.delete(`${this.endpoint}/${id}/force-delete`);
  }
}

export class UserRepository extends BaseRepositoryImpl<
  User,
  UserFormData,
  UserFormData
> {
  constructor() {
    super("/users");
  }
}

export class RoleRepository extends BaseRepositoryImpl<
  Role,
  RoleFormData,
  RoleFormData
> {
  constructor() {
    super("/roles");
  }
}

export class PermissionRepository extends BaseRepositoryImpl<
  Permission,
  PermissionFormData,
  PermissionFormData
> {
  constructor() {
    super("/permissions");
  }
}
