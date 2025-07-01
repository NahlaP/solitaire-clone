import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form18TemplateView } from 'src/sections/forms/form18/view';

export default async function Form18ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 28);

  if (!data) return <NotFoundView hideLayout />;

  return <Form18TemplateView data={data} />;
}
