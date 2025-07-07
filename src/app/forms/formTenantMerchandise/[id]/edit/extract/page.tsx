import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormTenantMerchandiseTemplateView } from 'src/sections/forms/formTenantMerchandise/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 29);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Tenant Merchandise | ${shopName}`,
  };
}

export default async function TenantMerchandiseExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 29);

  if (!data) return <NotFoundView hideLayout />;

  return <FormTenantMerchandiseTemplateView data={data} />;
}
