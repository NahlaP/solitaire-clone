import { getFormInformation } from 'src/lib/api';
import { Form02BCreateView } from 'src/sections/forms/form02B/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 6);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 02B | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form02BCreatePage({ params }: Props) {
  const { id } = params;
  return <Form02BCreateView unitId={id} />;
}
