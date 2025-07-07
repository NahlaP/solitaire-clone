import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02AEditView } from 'src/sections/forms/form02A/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 4);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 02A | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 4);

  console.log(data);

  if (!data) return <NotFoundView hideLayout />;

  return <Form02AEditView unitId={id} data={data} />;
}
