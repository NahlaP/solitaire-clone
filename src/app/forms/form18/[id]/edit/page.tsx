import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form18EditView } from 'src/sections/forms/form18/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 28);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 18 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 28);

  if (!data) return <NotFoundView hideLayout />;

  return <Form18EditView unitId={params.id} data={data} />;
}
