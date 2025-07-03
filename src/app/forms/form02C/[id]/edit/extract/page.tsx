import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02cTemplate2View } from 'src/sections/forms/form02C/view';

export const metadata = {
  title: 'Extract Form 02C',
};

export default async function Form02cExtract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 12);

  if (!data) return <NotFoundView hideLayout />;

  return <Form02cTemplate2View data={data} />;
}
