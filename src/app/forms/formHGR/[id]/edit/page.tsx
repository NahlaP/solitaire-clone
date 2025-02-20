import { FormHGREditView } from 'src/sections/forms/formHGR/view/formHGR-edit-view';

export const metadata = {
  title: 'Create Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default function FormHGREditPage({ params }: Props) {
  const { id } = params;
  return <FormHGREditView unitId={id} />;
}
