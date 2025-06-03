"use client";

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";
import { DashboardContent } from "src/layouts/dashboard";
import UserList from "src/sections/user-main/view/user-list";

export default function Page() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="User List"
        links={[
          { name: "Dashboard", href: "/dashboard" },
          { name: "User List", href: "/user" },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <UserList />
    </DashboardContent>
  )
}