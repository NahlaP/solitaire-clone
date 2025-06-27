import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGRTemplateView } from 'src/sections/forms/formHGR/view';

export default async function FormHGRExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 31);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGRTemplateView data={data} />;
}
