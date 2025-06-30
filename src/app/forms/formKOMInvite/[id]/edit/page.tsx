import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOMInviteEditView } from 'src/sections/forms/formKOM-invite/view/formKOM-invite-edit-view';

export const metadata = {
  title: 'KOM Invite | Tory Burch',
};

type Props = {
  params: { id: string };
};

export default async function FormKOMInviteEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 3);

  console.log('Form KOM Invite Edit Page Data: ', data);

  if (!data) return <NotFoundView hideLayout />;

  return <FormKOMInviteEditView unitId={id} data={data} />;
}
