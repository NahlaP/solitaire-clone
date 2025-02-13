import FormCivilDefenseNewEditForm from 'src/sections/forms/formCivilDefence/formCivilDefence-new-edit-form';
import { FormCivilDefenseCreateView } from 'src/sections/forms/formCivilDefence/view';

export const metadata = {
  title: 'Civil Form NOC',
};

type Props = {
  params: { id: string };
};

export default function FormHGICreatePage({ params }: Props) {
  const { id } = params;
  return <FormCivilDefenseCreateView unitId={id} />;
}
