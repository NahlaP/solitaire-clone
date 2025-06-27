import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form09TemplateView, Form09Template2View } from 'src/sections/forms/form09/view';

export default async function Form09Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 15);

  if (!data) return <NotFoundView hideLayout />;

  return <Form09Template2View data={data} />;
}
