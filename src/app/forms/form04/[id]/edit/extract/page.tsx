import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form04TemplateView, Form04Template2View } from 'src/sections/forms/form04/view';

export const metadata = {
  title: 'Print Form 04',
};

export default async function Page({ params: { id } }: { params: { id: string } }) {
  const data = await getFormInformation(id, 2);

  if (!data) return <NotFoundView hideLayout />;

  return <Form04Template2View data={data} />;
}
