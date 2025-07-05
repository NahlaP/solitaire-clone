import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form14EditView } from 'src/sections/forms/form14/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 23);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 14 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 23);

  if (!data) return <NotFoundView hideLayout />;

  return <Form14EditView unitId={params.id} data={data} />;
}
