import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGPEditView } from 'src/sections/forms/formHGP/view/formHGP-edit-view';

export const metadata = {
  title: 'Hoarding Graphivcs and Payment',
};

type Props = {
  params: { id: string };
};

export default async function FormHGPCreatePage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 13);

  if (!data) return <NotFoundView hideLayout />

  return <FormHGPEditView unitId={id} data={data} />;
}
