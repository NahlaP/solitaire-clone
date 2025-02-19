import { FormKOM2EditView } from 'src/sections/forms/formKOM2/view';

export const metadata = {
  title: 'MOM | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default function FormKOM2EditPage({ params }: Props) {
  const { id } = params;
  return <FormKOM2EditView  unitId={id} />;
}
