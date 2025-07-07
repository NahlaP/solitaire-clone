import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form10TemplateView } from 'src/sections/forms/form10/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 19);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 10 | ${shopName}`,
  };
}

export default async function Form10ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 19);

  if (!data) return <NotFoundView hideLayout />;

  return <Form10TemplateView data={data} />;
}
