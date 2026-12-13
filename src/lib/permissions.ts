/** Role-based access for the admin dashboard. */

export type Role = "admin" | "sales" | "editor";

export const ROLES: { value: Role; label: string; description: string }[] = [
  { value: "admin", label: "Admin", description: "Everything, including users, settings and exports" },
  { value: "sales", label: "Sales", description: "View and work leads: status, notes, manual leads" },
  { value: "editor", label: "Editor", description: "Website content, case studies, blog posts and page text" },
];

const MATRIX = {
  viewLeads: ["admin", "sales"],
  manageLeads: ["admin", "sales"],
  createLeads: ["admin", "sales"],
  assignLeads: ["admin"],
  exportLeads: ["admin"],
  manageContent: ["admin", "editor"],
  managePages: ["admin", "editor"],
  manageSettings: ["admin"],
  manageUsers: ["admin"],
  viewLaunch: ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof MATRIX;

export function can(role: Role, permission: Permission): boolean {
  return (MATRIX[permission] as readonly Role[]).includes(role);
}
