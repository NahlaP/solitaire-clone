import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormCivilDefenseDrawingTemplateView } from 'src/sections/forms/formCivilDefenseDrawing/view';

export default async function FormCivilDefenseDrawingExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 14);

  if (!data) return <NotFoundView hideLayout />;

  return <FormCivilDefenseDrawingTemplateView data={data} />;
}
