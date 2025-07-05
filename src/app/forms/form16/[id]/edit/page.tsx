import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form16EditView } from 'src/sections/forms/form16/view/form16-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 26);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 16 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 26);

  if (!data) return <NotFoundView hideLayout />;

  return <Form16EditView unitId={params.id} data={data} />;
}
