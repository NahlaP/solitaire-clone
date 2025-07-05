import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error/not-found-view';
import { AuthorityCompletionCertificatesEditView } from 'src/sections/forms/formAuthorityCompletionCertificates/view/formAuthorityCompletionCertificates-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 25);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Authority Completion Certificates | ${shopName}`,
  };
}
type Props = {
  params: { id: string };
};

export default async function FormAuthorityCompletionCertificatesCreatePage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 25);

  console.log('Form Authority Completion Certificates Data:', data);

  if (!data) return <NotFoundView hideLayout />;

  return <AuthorityCompletionCertificatesEditView unitId={id} data={data} />;
}
