import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form15EditView } from 'src/sections/forms/form15/view/form15-edit-view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 24);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 15 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function Page({ params, searchParams }: Props) {
  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${params.id}/form/${24}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(params.id, 24);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <Form15EditView unitId={params.id} data={data} />;
}
