import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form10EditView } from 'src/sections/forms/form10/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 19);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 10 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 19);

  console.log('Form 10 Edit Data: ', data);

  if (!data) return <NotFoundView hideLayout />;

  return <Form10EditView unitId={id} data={data} />;
}
