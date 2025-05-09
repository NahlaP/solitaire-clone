import { getFormInformation } from 'src/lib/api';
import { FormKOM2EditView } from 'src/sections/forms/formKOM2/view';

export const metadata = {
  title: 'MOM | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default async function FormKOM2EditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 5);

  return <FormKOM2EditView unitId={id} data={data} />;
}
