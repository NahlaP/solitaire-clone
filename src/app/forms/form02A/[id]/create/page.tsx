import { getFormInformation } from 'src/lib/api';
import { Form02ACreateView } from 'src/sections/forms/form02A/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 4);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 02A | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form02ACreatePage({ params }: Props) {
  const { id } = params;
  return <Form02ACreateView unitId={id} />;
}
