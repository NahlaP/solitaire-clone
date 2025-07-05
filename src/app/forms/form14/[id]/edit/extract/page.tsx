import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form14TemplateView } from 'src/sections/forms/form14/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 23);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 14 | ${shopName}`,
  };
}

export default async function Form14Extract({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 23);

  if (!data) return <NotFoundView hideLayout />;

  return <Form14TemplateView data={data} />;
}
