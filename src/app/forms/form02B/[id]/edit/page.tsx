import { getFormInformation } from 'src/lib/api';
import { Form02BEditView } from 'src/sections/forms/form02B/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 6);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 02B | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 6);

  console.log(data);

  return <Form02BEditView unitId={id} data={data} />;
}
