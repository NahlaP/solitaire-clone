import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOM2EditView } from 'src/sections/forms/formKOM2/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 5);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Kick-Off Acknowledgement | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function FormKOM2EditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 5);

  console.log('data', data);

  if (!data) return <NotFoundView hideLayout />;

  return <FormKOM2EditView unitId={id} data={data} />;
}
