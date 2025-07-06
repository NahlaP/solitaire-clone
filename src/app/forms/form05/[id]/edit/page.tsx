import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form05EditView } from 'src/sections/forms/form05/view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export const metadata = {
  title: 'Edit Form 05',
};

type Props = {
  params: { id: string };
  searchParams: { version?: string };
};

export default async function Page({ params: { id }, searchParams }: Props) {
  // const data = await getFormInformation(id, 9);

  // console.log("Form 05 Edit Page Data: ", data);
  // if (!data) return <NotFoundView hideLayout />

  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${9}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 9);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <Form05EditView unitId={id} data={data} />;
}
