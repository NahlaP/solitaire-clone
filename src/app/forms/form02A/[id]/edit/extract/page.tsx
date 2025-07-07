import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02aTemplate2View } from 'src/sections/forms/form02A/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 4);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 02A | ${shopName}`,
  };
}

export default async function Form02Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 4);

  if (!data) return <NotFoundView hideLayout />;

  return <Form02aTemplate2View data={data} />;
}
