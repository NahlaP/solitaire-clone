import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form15TemplateView } from 'src/sections/forms/form15/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 24);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 15 | ${shopName}`,
  };
}

export default async function Page({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 24);

  if (!data) return <NotFoundView hideLayout />;

  return <Form15TemplateView data={data} />;
}
