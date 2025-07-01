import { getFormInformation } from 'src/lib/api';
import { NotFoundView } from 'src/sections/error';
import { Form13EditView } from 'src/sections/forms/form13/view';

export const metadata = {
  title: 'Edit Form 13',
};

type Props = {
  params: { id: string };
};

export default async function Page({ params }: Props) {
  const data = await getFormInformation(params.id, 32);

  if (!data) return <NotFoundView hideLayout />;

  return <Form13EditView unitId={params.id} data={data} />;
}
