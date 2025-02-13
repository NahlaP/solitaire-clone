import { AuthorityCompletionCertificatesCreateView } from 'src/sections/forms/formAuthorityCompletionCertificates/view';

export const metadata = {
  title: 'Create Form Authority Completion Certificates',
};

type Props = {
  params: { id: string };
};

export default function FormAuthorityCompletionCertificatesCreatePage({ params }: Props) {
  const { id } = params;
  return <AuthorityCompletionCertificatesCreateView unitId={id} />;
}
