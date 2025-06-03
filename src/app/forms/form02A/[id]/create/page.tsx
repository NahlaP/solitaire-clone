import { Form02ACreateView } from "src/sections/forms/form02A/view";

export const metadata = {
  title: 'Create Form 02'
};

type Props = {
  params: {id: string};
};

export default function Form02ACreatePage( { params }: Props ){
   const { id } = params;
   return <Form02ACreateView unitId={id} />;
}
