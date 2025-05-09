import { Form02BCreateView } from "src/sections/forms/form02B/view";

export const metadata = {
  title: 'Create Form 02'
};

type Props = {
  params: {id: string};
};

export default function Form02BCreatePage( { params }: Props ){
   const { id } = params;
   return <Form02BCreateView unitId={id} />;
}
