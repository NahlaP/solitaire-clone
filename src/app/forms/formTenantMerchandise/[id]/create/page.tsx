import { TenantMerchandiseCreateView } from 'src/sections/forms/formTenantMerchandise/view';

export const metadata = {
  title: 'Create Form Tenant Merchandise',
};

type Props = {
  params: { id: string };
};

export default function FormTenantMerchandiseCreatePage({ params }: Props) {
  const { id } = params;
  return <TenantMerchandiseCreateView unitId={id} />;
}
