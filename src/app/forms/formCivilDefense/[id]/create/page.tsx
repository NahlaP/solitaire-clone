import { getFormInformation } from 'src/lib/api';
import FormCivilDefenseNewEditForm from 'src/sections/forms/formCivilDefence/formCivilDefence-new-edit-form';
import { FormCivilDefenseCreateView } from 'src/sections/forms/formCivilDefence/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 20);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Civil Defense NOC | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormHGICreatePage({ params }: Props) {
  const { id } = params;
  return <FormCivilDefenseCreateView unitId={id} />;
}
