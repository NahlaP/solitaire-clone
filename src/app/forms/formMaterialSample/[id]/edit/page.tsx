import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { MaterialSampleEditView } from 'src/sections/forms/formMaterialSample/view/formMaterialSample-edit-view';

export const metadata = {
  title: 'Material Sample | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default async function FormMaterialSampleEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 11);

  console.log("data", data.formFields.materialList);

  if (!data) return <NotFoundView hideLayout />;

  return <MaterialSampleEditView unitId={id} data={data} />;
}
