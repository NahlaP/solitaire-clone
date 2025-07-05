import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form04EditView } from 'src/sections/forms/form04/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 7);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 04 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 7);

  console.log('Form 04 Edit Page Data: ', data);

  if (!data) return <NotFoundView hideLayout />;

  return <Form04EditView unitId={id} data={data} />;
}
