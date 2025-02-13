import { FormHGICreateView } from 'src/sections/forms/formHGI/view';

export const metadata = {
  title: 'Create Hoarding Graphivcs Installation',
};

type Props = {
  params: { id: string };
};

export default function FormHGICreatePage({ params }: Props) {
  const { id } = params;
  return <FormHGICreateView unitId={id} />;
}
