import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form19EditView } from 'src/sections/forms/form19/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 30);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 19 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 30);

  if (!data) return <NotFoundView hideLayout />;

  return <Form19EditView unitId={params.id} data={data} />;
}
