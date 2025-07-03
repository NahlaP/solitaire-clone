import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form16TemplateView } from 'src/sections/forms/form16/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 26);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 16 | ${shopName}`,
  };
}

export default async function Form16ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 26);

  if (!data) return <NotFoundView hideLayout />;

  return <Form16TemplateView data={data} />;
}
