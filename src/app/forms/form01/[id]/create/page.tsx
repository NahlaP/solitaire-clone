import { Form01CreateView } from "src/sections/forms/form01/view";

export const metadata = {
  title: 'Toryburch FORM01 | SOLITAIRE'
};

type Props = {
  params: {id: string};
};

export default function Form01CreatePage( { params }: Props ) {
   const { id } = params;
   return <Form01CreateView unitId={id} />;
}
