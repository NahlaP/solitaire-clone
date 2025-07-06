import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form03EditView } from 'src/sections/forms/form03/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 2);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 03 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 2);

  console.log('Form 03 Edit Page Data: ', data);

  if (!data) return <NotFoundView hideLayout />;

  return <Form03EditView unitId={id} data={data} />;
}
