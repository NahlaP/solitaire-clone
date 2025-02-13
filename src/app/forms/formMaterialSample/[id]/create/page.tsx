import { MaterialSampleCreateView } from 'src/sections/forms/formMaterialSample/view';

export const metadata = {
  title: 'Create Form Material',
};

type Props = {
  params: { id: string };
};

export default function FormMaterialSampleCreatePage({ params }: Props) {
  const { id } = params;
  return <MaterialSampleCreateView unitId={id} />;
}
