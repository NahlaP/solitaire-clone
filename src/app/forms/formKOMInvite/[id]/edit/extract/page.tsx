import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormKOMTemplateView } from 'src/sections/forms/formKOM-invite/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 3);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Kick-Off Meeting Invite | ${shopName}`,
  };
}

export default async function FormKOMInviteExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 3);

  if (!data) return <NotFoundView hideLayout />;

  return <FormKOMTemplateView data={data} />;
}
