import { FormHGICreateView } from 'src/sections/forms/formHGI/view';
import { FormHGIEditView } from 'src/sections/forms/formHGI/view/formHGI-edit-view';

export const metadata = {
  title: 'Create Hoarding Graphivcs Installation',
};

type Props = {
  params: { id: string };
};

export default function FormHGIEditPage({ params }: Props) {
  const { id } = params;
  return <FormHGIEditView unitId={id} />;
}
