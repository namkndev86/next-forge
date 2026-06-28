export interface MemberUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member" | "guest";
  status: "active" | "pending";
}
