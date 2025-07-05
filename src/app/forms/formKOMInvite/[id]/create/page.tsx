import { getFormInformation } from 'src/lib/api';
import { FormKOMInviteCreateView } from 'src/sections/forms/formKOM-invite/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 3);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Kick-Off Meeting Invite | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormKOMInviteCreatePage({ params }: Props) {
  const { id } = params;
  return <FormKOMInviteCreateView unitId={id} />;
}
