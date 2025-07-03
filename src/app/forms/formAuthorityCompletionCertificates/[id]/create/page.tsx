import { getFormInformation } from 'src/lib/api';
import { AuthorityCompletionCertificatesCreateView } from 'src/sections/forms/formAuthorityCompletionCertificates/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 25);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `New Authority Completion Certificates | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default function FormAuthorityCompletionCertificatesCreatePage({ params }: Props) {
  const { id } = params;
  return <AuthorityCompletionCertificatesCreateView unitId={id} />;
}
