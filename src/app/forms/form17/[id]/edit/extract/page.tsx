import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form17TemplateView } from 'src/sections/forms/form17/view';

export default async function Form17ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 27);

  if (!data) return <NotFoundView hideLayout />;

  return <Form17TemplateView data={data} />;
}
