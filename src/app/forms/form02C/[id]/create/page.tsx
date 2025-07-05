import { Form02CCreateView } from 'src/sections/forms/form02C/view';

export const metadata = {
  title: 'Create Form 02C',
};

type Props = {
  params: { id: string };
};

export default function Form02BCreatePage({ params }: Props) {
  const { id } = params;
  return <Form02CCreateView unitId={id} />;
}
