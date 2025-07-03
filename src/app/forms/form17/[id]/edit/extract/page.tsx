import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form17TemplateView } from 'src/sections/forms/form17/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 27);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 17 | ${shopName}`,
  };
}

export default async function Form17ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 27);

  if (!data) return <NotFoundView hideLayout />;

  return <Form17TemplateView data={data} />;
}
