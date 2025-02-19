import { FormKOMInviteEditView } from "src/sections/forms/formKOM-invite/view/formKOM-invite-edit-view";


export const metadata = {
  title: 'KOM Invite | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default function FormKOMInviteEditPage({ params }: Props) {
  const { id } = params;
  return <FormKOMInviteEditView unitId={id} />;
}
