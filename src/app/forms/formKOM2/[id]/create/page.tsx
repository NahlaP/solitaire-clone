import { getFormInformation } from 'src/lib/api';
import { FormKOM2CreateView } from 'src/sections/forms/formKOM2/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 5);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Kick-Off Acknowledgement | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormKOM2CreatePage({ params }: Props) {
  const { id } = params;
  return <FormKOM2CreateView unitId={id} />;
}
