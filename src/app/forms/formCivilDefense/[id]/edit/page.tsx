import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import FormCivilDefenseNewEditForm from 'src/sections/forms/formCivilDefence/formCivilDefence-new-edit-form';
import { FormCivilDefenseCreateView } from 'src/sections/forms/formCivilDefence/view';
import { FormCivilDefenseEditView } from 'src/sections/forms/formCivilDefence/view/formCivilDefense-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 20);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Civil Defense NOC | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function FormHGIEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 20);

  console.log('Form Civil Defense Data:', data);

  if (!data) return <NotFoundView hideLayout />;

  return <FormCivilDefenseEditView unitId={id} data={data} />;
}
