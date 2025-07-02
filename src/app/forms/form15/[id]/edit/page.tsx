import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form15EditView } from 'src/sections/forms/form15/view/form15-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 24);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 15 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 24);

  if (!data) return <NotFoundView hideLayout />;

  return <Form15EditView unitId={params.id} data={data} />;
}
