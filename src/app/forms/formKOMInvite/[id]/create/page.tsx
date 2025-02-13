import { FormKOMInviteCreateView } from 'src/sections/forms/formKOM-invite/view';

export const metadata = {
  title: 'KOM Invite',
};

type Props = {
  params: { id: string };
};

export default function FormKOMInviteCreatePage({ params }: Props) {
  const { id } = params;
  return <FormKOMInviteCreateView unitId={id} />;
}
