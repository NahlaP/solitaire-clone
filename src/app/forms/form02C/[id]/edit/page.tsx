import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form02CEditView } from 'src/sections/forms/form02C/view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export const metadata = {
  title: 'Edit Form 02C',
};

type Props = {
  params: { id: string };
  searchParams: { version?: string };
};

export default async function Page({ params: { id }, searchParams }: Props) {
  // const data = await getFormInformation(id, 12);

  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${12}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 12);
  }

  if (!data) return <NotFoundView hideLayout />;
  if (!data) return <NotFoundView hideLayout />;

  return <Form02CEditView unitId={id} data={data} />;
}
