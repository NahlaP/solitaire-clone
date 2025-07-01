import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOM2TemplateView } from 'src/sections/forms/formKOM2/view';

export default async function FormKOMInviteExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 5);

  if (!data) return <NotFoundView hideLayout />;

  return <FormKOM2TemplateView data={data} />;
}
