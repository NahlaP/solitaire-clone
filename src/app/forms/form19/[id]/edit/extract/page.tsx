import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form19TemplateView } from 'src/sections/forms/form19/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 30);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 19 | ${shopName}`,
  };
}

export default async function Form19ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 30);

  if (!data) return <NotFoundView hideLayout />;

  return <Form19TemplateView data={data} />;
}
