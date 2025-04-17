"use client";

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";
import { DashboardContent } from "src/layouts/dashboard";
import UnitList from "src/sections/unit-main/view/unit-list";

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
      <UnitList />
    </DashboardContent>
  )
}