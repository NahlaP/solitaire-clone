import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form03TemplateView } from 'src/sections/forms/form03/view';

export const metadata = {
  title: 'Print Form 03',
};

export default async function Page({
  params: { id }
}: {
  params: { id: string };
}) {

  const data = await getFormInformation(id, 2);
  
  if (!data) return <NotFoundView hideLayout />

  return <Form03TemplateView data={data} />;
}
