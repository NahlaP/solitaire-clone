import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormAuthorityCompletionCertificatesTemplateView } from 'src/sections/forms/formAuthorityCompletionCertificates/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 25);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Extract Authority Completion Certificates | ${shopName}`,
  };
}

export default async function FormAuthorityCompletionCertificatesExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 25);

  if (!data) return <NotFoundView hideLayout />;

  return <FormAuthorityCompletionCertificatesTemplateView data={data} />;
}
