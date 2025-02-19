import { CivilDefenseDrawingCreateView } from 'src/sections/forms/formCivilDefenseDrawing/view';

export const metadata = {
  title: 'Create Form Civil Defense Drawing',
};

type Props = {
  params: { id: string };
};

export default function FormCivilDefenseDrawingCreatePage({ params }: Props) {
  const { id } = params;
  return <CivilDefenseDrawingCreateView unitId={id} />;
}
