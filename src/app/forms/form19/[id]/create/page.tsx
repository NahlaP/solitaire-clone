import { Form19CreateView } from "src/sections/forms/form19/view";


export const metadata = {
    title: 'Create Form 19'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Form19CreatePage( { params }: Props ){
     const { id } = params;
     return <Form19CreateView unitId={id} />;
  }