import { getFormInformation } from 'src/lib/api';
import { Form19CreateView } from 'src/sections/forms/form19/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 30);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 19 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form19CreatePage({ params }: Props) {
  const { id } = params;
  return <Form19CreateView unitId={id} />;
}
