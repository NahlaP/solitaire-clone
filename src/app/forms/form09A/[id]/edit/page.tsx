import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form09AEditView } from 'src/sections/forms/form09A/view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 1);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 09A | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function Page({ params: { id }, searchParams }: Props) {
  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${17}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 17);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <Form09AEditView unitId={id} data={data} />;
}
