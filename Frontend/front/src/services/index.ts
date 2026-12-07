import {
  UserRepository,
  RoleRepository,
  PermissionRepository,
} from "@/repositories";
import {
  PaginatedResponse,
  User,
  Role,
  Permission,
  UserFormData,
  RoleFormData,
  PermissionFormData,
} from "@/types";

export class BaseService<T, TCreate, TUpdate> {
  protected repository: {
    index: (params?: Record<string, string | number>) => Promise<PaginatedResponse<T>>;
    store: (data: TCreate) => Promise<T>;
    show: (id: number | string) => Promise<T>;
    update: (id: number | string, data: TUpdate) => Promise<T>;
    destroy: (id: number | string) => Promise<void>;
    restore: (id: number | string) => Promise<T>;
    forceDelete: (id: number | string) => Promise<void>;
  };

  constructor(repository: {
    index: (params?: Record<string, string | number>) => Promise<PaginatedResponse<T>>;
    store: (data: TCreate) => Promise<T>;
    show: (id: number | string) => Promise<T>;
    update: (id: number | string, data: TUpdate) => Promise<T>;
    destroy: (id: number | string) => Promise<void>;
    restore: (id: number | string) => Promise<T>;
    forceDelete: (id: number | string) => Promise<void>;
  }) {
    this.repository = repository;
  }

  async index(params?: Record<string, string | number>): Promise<PaginatedResponse<T>> {
    return this.repository.index(params);
  }

  async store(data: TCreate): Promise<T> {
    return this.repository.store(data);
  }

  async show(id: number | string): Promise<T> {
    return this.repository.show(id);
  }

  async update(id: number | string, data: TUpdate): Promise<T> {
    return this.repository.update(id, data);
  }

  async destroy(id: number | string): Promise<void> {
    return this.repository.destroy(id);
  }

  async restore(id: number | string): Promise<T> {
    return this.repository.restore(id);
  }

  async forceDelete(id: number | string): Promise<void> {
    return this.repository.forceDelete(id);
  }
}

export class UserService extends BaseService<
  User,
  UserFormData,
  UserFormData
> {
  constructor() {
    super(new UserRepository());
  }
}

export class RoleService extends BaseService<Role, RoleFormData, RoleFormData> {
  constructor() {
    super(new RoleRepository());
  }
}

export class PermissionService extends BaseService<
  Permission,
  PermissionFormData,
  PermissionFormData
> {
  constructor() {
    super(new PermissionRepository());
  }
}
