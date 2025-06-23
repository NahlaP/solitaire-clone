import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form09ATemplateView } from 'src/sections/forms/form09A/view';

export default async function Form09AExtract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 17);

  if (!data) return <NotFoundView hideLayout />;

  return <Form09ATemplateView data={data} />;
}
