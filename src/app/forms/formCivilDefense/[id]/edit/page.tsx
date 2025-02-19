import FormCivilDefenseNewEditForm from 'src/sections/forms/formCivilDefence/formCivilDefence-new-edit-form';
import { FormCivilDefenseCreateView } from 'src/sections/forms/formCivilDefence/view';
import { FormCivilDefenseEditView } from 'src/sections/forms/formCivilDefence/view/formCivilDefense-edit-view';

export const metadata = {
  title: 'Civil Form NOC',
};

type Props = {
  params: { id: string };
};

export default function FormHGIEditPage({ params }: Props) {
  const { id } = params;
  return <FormCivilDefenseEditView unitId={id} />;
}
