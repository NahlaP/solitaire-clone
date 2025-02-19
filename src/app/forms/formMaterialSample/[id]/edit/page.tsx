import { MaterialSampleCreateView } from 'src/sections/forms/formMaterialSample/view';

export const metadata = {
  title: 'Material Sample | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default function FormMaterialSampleEditPage({ params }: Props) {
  const { id } = params;
  return <MaterialSampleCreateView unitId={id} />;
}
