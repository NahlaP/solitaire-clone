import { FormKOM2CreateView } from 'src/sections/forms/formKOM2/view';

export const metadata = {
  title: 'Create Form KOM',
};

type Props = {
  params: { id: string };
};

export default function FormKOM2CreatePage({ params }: Props) {
  const { id } = params;
  return <FormKOM2CreateView unitId={id} />;
}
