import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { FormHGICreateView } from 'src/sections/forms/formHGI/view';
import { FormHGIEditView } from 'src/sections/forms/formHGI/view/formHGI-edit-view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 18);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Hoarding Graphics Installation | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function FormHGIEditPage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 18);

  if (!data) return <NotFoundView hideLayout />;

  return <FormHGIEditView unitId={id} data={data} />;
}
