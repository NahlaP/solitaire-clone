import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { MaterialSampleEditView } from 'src/sections/forms/formMaterialSample/view/formMaterialSample-edit-view';
import { IBaseForm } from 'src/types/base';
import { baseURL } from 'src/utils/aws-axios';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 11);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Material Samples | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
  searchParams: { version?: string };
};

export default async function FormMaterialSampleEditPage({ params, searchParams }: Props) {
  const { id } = params;
  let data: any;

  if (searchParams.version) {
    const res = await fetch(`${baseURL}/forms/unit/${id}/form/${11}/details`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    const response = (await res.json()) as IBaseForm[];

    data = response.find((item) => item.version === parseInt(searchParams.version as string));
  } else {
    data = await getFormInformation(id, 11);
  }

  if (!data) return <NotFoundView hideLayout />;

  return <MaterialSampleEditView unitId={id} data={data} />;
}
