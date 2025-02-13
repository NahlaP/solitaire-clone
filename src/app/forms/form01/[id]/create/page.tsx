import { Form01CreateView } from "src/sections/forms/form01/view";

export const metadata = {
  title: 'Create Form 01'
};

type Props = {
  params: {id: string};
};

export default function Form01CreatePage( { params }: Props ){
   const { id } = params;
   return <Form01CreateView unitId={id} />;
}
