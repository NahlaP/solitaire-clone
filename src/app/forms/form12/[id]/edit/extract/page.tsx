import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form12TemplateView } from 'src/sections/forms/form12/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 22);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 12 | ${shopName}`,
  };
}

export default async function Form12ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 22);

  if (!data) return <NotFoundView hideLayout />;

  return <Form12TemplateView data={data} />;
}
