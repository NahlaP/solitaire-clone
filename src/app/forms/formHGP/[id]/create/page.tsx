import { FormHGPCreateView } from 'src/sections/forms/formHGP/view';

export const metadata = {
  title: 'Create Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default function FormHGPCreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGPCreateView unitId={id} />;
}
