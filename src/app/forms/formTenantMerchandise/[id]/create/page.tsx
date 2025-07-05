import { getFormInformation } from 'src/lib/api';
import { TenantMerchandiseCreateView } from 'src/sections/forms/formTenantMerchandise/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 29);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Tenant Merchandise | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormTenantMerchandiseCreatePage({ params }: Props) {
  const { id } = params;
  return <TenantMerchandiseCreateView unitId={id} />;
}
