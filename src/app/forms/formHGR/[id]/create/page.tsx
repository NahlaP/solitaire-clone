import { FormHGRCreateView } from 'src/sections/forms/formHGR/view';

export const metadata = {
  title: 'Create Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default function FormHGRCreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGRCreateView unitId={id} />;
}
