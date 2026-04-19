import { Model } from "./Model";
import { User } from "@/types/user";

export class UserModel extends Model<any> {
  constructor() {
    super("/api/v1/autorisations");
  }

  private async withUserEndpoint<TResult>(fn: () => Promise<TResult>) {
    const prev = this.endpoint;
    this.getBaseUrl("/api/v1/users");
    try {
      return await fn();
    } finally {
      this.endpoint = prev;
    }
  }

  async createUser(payload: Partial<User>) {
    return this.withUserEndpoint(async () => {
      const res = await this.request("/", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return this.unwrap<User>(res);
    });
  }

  async updateUser(id: string, payload: Partial<User>) {
    return this.withUserEndpoint(async () => {
      const res = await this.request(`/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      return this.unwrap<User>(res);
    });
  }

  async deleteUser(id: string) {
    return this.withUserEndpoint(async () => {
      await this.request(`/${id}`, { method: "DELETE" });
    });
  }

  async getUsers(authId: string) {
    return this.withUserEndpoint(async () => {
      const res = await this.request(`?autorisation=${authId}`);
      return this.unwrap<User[]>(res) ?? [];
    });
  }
}
