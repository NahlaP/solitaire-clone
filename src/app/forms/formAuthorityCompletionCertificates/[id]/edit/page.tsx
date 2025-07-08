import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error/not-found-view';
import { AuthorityCompletionCertificatesEditView } from 'src/sections/forms/formAuthorityCompletionCertificates/view/formAuthorityCompletionCertificates-edit-view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 25);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Authority Completion Certificates | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function FormAuthorityCompletionCertificatesCreatePage({
  params,
  searchParams,
}: Props) {
  const { id } = params;
  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${25}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 25);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <AuthorityCompletionCertificatesEditView unitId={id} data={data} />;
}
