import { getFormInformation } from "src/lib/api";
import { NotFoundView } from "src/sections/error";
import { Form17EditView } from "src/sections/forms/form17/view/form17-edit-view";

export const metadata = {
  title: 'Edit Form 17'
};

type Props = {
  params: {id: string};
};

export default async function Page( { params }: Props ){

  const data = await getFormInformation(params.id, 27);

  if (!data) return <NotFoundView hideLayout />

  return <Form17EditView unitId={params.id} data={data} />;
}