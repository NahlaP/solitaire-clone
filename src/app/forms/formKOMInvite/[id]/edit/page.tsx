import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOMInviteEditView } from 'src/sections/forms/formKOM-invite/view/formKOM-invite-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 3);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Kick-Off Meeting Invite | ${shopName}`,
  };
}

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
