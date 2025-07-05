import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form11TemplateView } from 'src/sections/forms/form11/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 21);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Form 11 | ${shopName}`,
  };
}

export default async function Form11ExtractionPage({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 21);

  if (!data) return <NotFoundView hideLayout />;

  return <Form11TemplateView data={data} />;
}
