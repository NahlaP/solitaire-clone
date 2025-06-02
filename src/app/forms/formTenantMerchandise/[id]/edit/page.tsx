import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { TenantMerchandiseEditView } from 'src/sections/forms/formTenantMerchandise/view/formTenantMerchandise-edit-view';

export const metadata = {
  title: 'Create Form Tenant Merchandise',
};

type Props = {
  params: { id: string };
};

export default async function FormTenantMerchandiseEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 29);

  if (!data) return <NotFoundView hideLayout />

  return <TenantMerchandiseEditView unitId={id} data={data} />;
}
