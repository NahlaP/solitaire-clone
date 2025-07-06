import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02BEditView } from 'src/sections/forms/form02B/view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export const metadata = {
  title: 'Edit Form 02',
};

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export default async function Page({ params: { id }, searchParams }: Props) {
  let data: any = await getFormInformation(id, 6);

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${6}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 6);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <Form02BEditView unitId={id} data={data} />;
}
