import { FormKOMCreateView } from "src/sections/forms/formKOM/view";


export const metadata = {
    title: 'Create Form KOM'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function FormKOMCreatePage( { params }: Props ){
     const { id } = params;
     return <FormKOMCreateView unitId={id} />;
  }