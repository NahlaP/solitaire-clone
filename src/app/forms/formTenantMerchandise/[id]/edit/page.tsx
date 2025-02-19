import { TenantMerchandiseEditView } from 'src/sections/forms/formTenantMerchandise/view/formTenantMerchandise-edit-view';

export const metadata = {
  title: 'Create Form Tenant Merchandise',
};

type Props = {
  params: { id: string };
};

export default function FormTenantMerchandiseEditPage({ params }: Props) {
  const { id } = params;
  return <TenantMerchandiseEditView unitId={id} />;
}
