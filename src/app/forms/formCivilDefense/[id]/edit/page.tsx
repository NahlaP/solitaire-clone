import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import FormCivilDefenseNewEditForm from 'src/sections/forms/formCivilDefence/formCivilDefence-new-edit-form';
import { FormCivilDefenseCreateView } from 'src/sections/forms/formCivilDefence/view';
import { FormCivilDefenseEditView } from 'src/sections/forms/formCivilDefence/view/formCivilDefense-edit-view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 20);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Civil Defense NOC | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function FormHGIEditPage({ params, searchParams }: Props) {
  const { id } = params;

  let data: any;

  if (searchParams?.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${20}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 20);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <FormCivilDefenseEditView unitId={id} data={data} />;
}
