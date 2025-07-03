import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form08TemplateView, Form08Template2View } from 'src/sections/forms/form08/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 16);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 08 | ${shopName}`,
  };
}

export default async function Form08Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 16);

  if (!data) return <NotFoundView hideLayout />;

  return <Form08Template2View data={data} />;
}
