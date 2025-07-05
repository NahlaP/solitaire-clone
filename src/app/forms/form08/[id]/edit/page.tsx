import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form08EditView } from 'src/sections/forms/form08/view/form08-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 16);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 08 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 16);

  if (!data) return <NotFoundView hideLayout />;

  return <Form08EditView unitId={id} data={data} />;
}
