import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGPTemplateView } from 'src/sections/forms/formHGP/view';

export default async function FormHGPExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 13);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGPTemplateView data={data} />;
}
