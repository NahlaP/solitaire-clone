import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form12EditView } from 'src/sections/forms/form12/view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 22);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 12 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function Page({ params, searchParams }: Props) {
  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${params.id}/form/${22}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(params.id, 22);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <Form12EditView unitId={params.id} data={data} />;
}
