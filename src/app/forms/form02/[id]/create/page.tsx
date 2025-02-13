import { Form02CreateView } from "src/sections/forms/form02/view";

export const metadata = {
  title: 'Create Form 02'
};

type Props = {
  params: {id: string};
};

export default function Form02CreatePage( { params }: Props ){
   const { id } = params;
   return <Form02CreateView unitId={id} />;
}
