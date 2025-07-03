import { getFormInformation } from 'src/lib/api';
import { Form18CreateView } from 'src/sections/forms/form18/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 28);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 18 | ${shopName}`,
  };
}
type Props = {
  params: { id: string };
};

export default function Form18CreatePage({ params }: Props) {
  const { id } = params;
  return <Form18CreateView unitId={id} />;
}
