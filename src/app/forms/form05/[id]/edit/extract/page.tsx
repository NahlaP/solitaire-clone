import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form05TemplateView, Form05Template2View } from 'src/sections/forms/form05/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 9);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 05 | ${shopName}`,
  };
}

export default async function Form05Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 9);

  if (!data) return <NotFoundView hideLayout />;

  return <Form05Template2View data={data} />;
}
