import { getFormInformation } from 'src/lib/api';
import { Form09ACreateView } from 'src/sections/forms/form09A/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 17);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Form 09A | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function Form09ACreatePage({ params }: Props) {
  const { id } = params;
  return <Form09ACreateView unitId={id} />;
}
