import { Form17EditView } from "src/sections/forms/form17/view/form17-edit-view";

export const metadata = {
    title: 'Edit Form 17'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form17EditView unitId={params.id} />;
  }