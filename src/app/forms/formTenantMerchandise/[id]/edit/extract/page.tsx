import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormTenantMerchandiseTemplateView } from 'src/sections/forms/formTenantMerchandise/view';

export default async function TenantMerchandiseExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 29);

  if (!data) return <NotFoundView hideLayout />;

  return <FormTenantMerchandiseTemplateView data={data} />;
}
