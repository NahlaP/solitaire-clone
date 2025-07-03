import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02bTemplate2View } from 'src/sections/forms/form02B/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 6);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 02B | ${shopName}`,
  };
}

export default async function Form02bExtract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 6);

  if (!data) return <NotFoundView hideLayout />;

  return <Form02bTemplate2View data={data} />;
}
