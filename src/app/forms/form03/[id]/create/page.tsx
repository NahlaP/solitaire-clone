import { Form03CreateView } from "src/sections/forms/form03/view";

export const metadata = {
    title: 'Create Form 03 '
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form03CreatePage( { params }: Props ){
     const { id } = params;
     return <Form03CreateView unitId={id} />;
  }