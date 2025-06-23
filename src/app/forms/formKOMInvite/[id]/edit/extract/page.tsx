import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOMTemplateView } from 'src/sections/forms/formKOM-invite/view';

export default async function FormKOMInviteExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 3);

  if (!data) return <NotFoundView hideLayout />;

  return <FormKOMTemplateView data={data} />;
}
