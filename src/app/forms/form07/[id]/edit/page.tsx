import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form07EditView } from 'src/sections/forms/form07/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 8);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 07 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 8);

  if (!data) return <NotFoundView hideLayout />;

  return <Form07EditView unitId={id} data={data} />;
}
