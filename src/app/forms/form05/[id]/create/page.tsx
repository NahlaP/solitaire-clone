import { getFormInformation } from 'src/lib/api';
import { Form05CreateView } from 'src/sections/forms/form05/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 9);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 05 | ${shopName}`,
  };
}
type Props = {
  params: { id: string };
};

export default function Form05CreatePage({ params }: Props) {
  const { id } = params;
  return <Form05CreateView unitId={id} />;
}
