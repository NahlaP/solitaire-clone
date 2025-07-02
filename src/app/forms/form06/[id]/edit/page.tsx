import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form06EditView } from 'src/sections/forms/form06/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 10);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 06 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 10);

  if (!data) return <NotFoundView hideLayout />;

  return <Form06EditView unitId={id} data={data} />;
}
