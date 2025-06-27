import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form14TemplateView } from 'src/sections/forms/form14/view';

export default async function Form14Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 23);

  if (!data) return <NotFoundView hideLayout />;

  return <Form14TemplateView data={data} />;
}
