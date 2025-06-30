import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form12TemplateView } from 'src/sections/forms/form12/view';

export default async function Form12ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 22);

  if (!data) return <NotFoundView hideLayout />;

  return <Form12TemplateView data={data} />;
}
