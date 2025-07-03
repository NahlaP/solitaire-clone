import { getFormInformation } from 'src/lib/api';
import { Form01EditView } from 'src/sections/forms/form01/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 1);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 01 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 1);

  return <Form01EditView unitId={id} currentForm01={data} />;
}
