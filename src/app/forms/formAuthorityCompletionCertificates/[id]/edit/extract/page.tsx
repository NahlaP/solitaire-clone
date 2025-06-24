import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormAuthorityCompletionCertificatesTemplateView } from 'src/sections/forms/formAuthorityCompletionCertificates/view';

export default async function FormAuthorityCompletionCertificatesExtractionPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const data = await getFormInformation(id, 25);

  if (!data) return <NotFoundView hideLayout />;

  return <FormAuthorityCompletionCertificatesTemplateView data={data} />;
}
