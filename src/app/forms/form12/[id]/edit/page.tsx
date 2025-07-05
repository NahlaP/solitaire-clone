import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form12EditView } from 'src/sections/forms/form12/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 22);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 12 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 22);

  console.log('Form 12 data:', data);

  if (!data) return <NotFoundView hideLayout />;

  return <Form12EditView unitId={params.id} data={data} />;
}
