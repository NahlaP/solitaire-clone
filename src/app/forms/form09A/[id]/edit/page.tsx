import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form09AEditView } from 'src/sections/forms/form09A/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 1);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 09A | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Page({ params: { id } }: Props) {
  const data = await getFormInformation(id, 17);

  if (!data) return <NotFoundView hideLayout />;

  return <Form09AEditView unitId={id} data={data} />;
}
