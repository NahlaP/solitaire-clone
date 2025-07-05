import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form11EditView } from 'src/sections/forms/form11/view';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const data = await getFormInformation(params.id, 19);
  const shopName = data?.shopName || 'Shop';
  return {
    title: `Form 11 | ${shopName}`,
  };
}

type Props = {
  params: { id: string };
};

export default async function Form11CreatePage({ params }: Props) {
  const { id } = params;

  const data = await getFormInformation(id, 21);

  if (!data) return <NotFoundView hideLayout />;

  return <Form11EditView unitId={id} data={data} />;
}
