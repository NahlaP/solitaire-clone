import { FormHGPEditView } from 'src/sections/forms/formHGP/view/formHGP-edit-view';

export const metadata = {
  title: 'Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default function FormHGPCreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGPEditView unitId={id} />;
}
