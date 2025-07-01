import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form01TemplateView, Form01Template2View } from 'src/sections/forms/form01/view';

export default async function Form01Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 1);

  if (!data) return <NotFoundView hideLayout />;

  return <Form01Template2View data={data} />;
}
