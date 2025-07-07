import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form06Template2View } from 'src/sections/forms/form06/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 10);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 06 | ${shopName}`,
  };
}

export default async function Form06Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 10);

  if (!data) return <NotFoundView hideLayout />;

  return <Form06Template2View data={data} />;
}
