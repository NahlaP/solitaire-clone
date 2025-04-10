"use client";

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";
import { DashboardContent } from "src/layouts/dashboard";
import { paths } from "src/routes/paths";
import CategoryList from "src/sections/category/view/category-list";

export default function CategoryPage() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Category List"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <CategoryList />
    </DashboardContent>
  )
}