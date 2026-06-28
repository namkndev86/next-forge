import type { MemberUser } from "../types/user";

export const userService = {
  getUsers: async (): Promise<MemberUser[]> => {
    // Mock domain service query simulating API request
    return [
      { id: "usr-1", name: "Sarah Connor", email: "sarah@next-forge.com", role: "admin", status: "active" },
      { id: "usr-2", name: "John Doe", email: "john@next-forge.com", role: "member", status: "active" },
      { id: "usr-3", name: "Alex Mercer", email: "alex@next-forge.com", role: "guest", status: "pending" },
    ];
  },
};
