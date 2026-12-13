import assert from "node:assert/strict";
import { test } from "node:test";
import { can, type Permission, type Role } from "@/lib/permissions";

const EXPECTED: Record<Role, Permission[]> = {
  admin: ["viewLeads", "manageLeads", "createLeads", "assignLeads", "exportLeads", "manageContent", "managePages", "manageSettings", "manageUsers", "viewLaunch"],
  sales: ["viewLeads", "manageLeads", "createLeads"],
  editor: ["manageContent", "managePages"],
};
const ALL = EXPECTED.admin;

for (const [role, allowed] of Object.entries(EXPECTED) as [Role, Permission[]][]) {
  test(`${role} has exactly the expected permissions`, () => {
    assert.deepEqual(ALL.filter((permission) => can(role, permission)), allowed);
  });
}
