import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form04TemplateView, Form04Template2View } from 'src/sections/forms/form04/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 7);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 04 | ${shopName}`,
  };
}

export default async function Form04Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 7);

  if (!data) return <NotFoundView hideLayout />;

  return <Form04Template2View data={data} />;
}
