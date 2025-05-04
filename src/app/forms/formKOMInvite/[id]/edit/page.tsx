import { getFormInformation } from "src/lib/api";
import { FormKOMInviteEditView } from "src/sections/forms/formKOM-invite/view/formKOM-invite-edit-view";


export const metadata = {
  title: 'KOM Invite | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default async function FormKOMInviteEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 2);

  return <FormKOMInviteEditView unitId={id} data={data}  />;
}
