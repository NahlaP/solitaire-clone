import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGREditView } from 'src/sections/forms/formHGR/view/formHGR-edit-view';

export const metadata = {
  title: 'Create Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default async function FormHGREditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 31);

  if (!data) return <NotFoundView hideLayout />

  return <FormHGREditView unitId={id} data={data} />;
}
