import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGITemplateView } from 'src/sections/forms/formHGI/view';

export default async function FormHGIExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 18);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGITemplateView data={data} />;
}
