import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form11TemplateView } from 'src/sections/forms/form11/view';

export default async function Form11ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 21);

  if (!data) return <NotFoundView hideLayout />;

  return <Form11TemplateView data={data} />;
}
