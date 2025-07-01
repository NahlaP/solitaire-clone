import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form07Template2View } from 'src/sections/forms/form07/view';

export default async function Form07Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 8);

  if (!data) return <NotFoundView hideLayout />;

  return <Form07Template2View data={data} />;
}
