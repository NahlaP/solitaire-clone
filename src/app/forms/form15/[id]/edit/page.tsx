import { Form15EditView } from "src/sections/forms/form15/view/form15-edit-view";

export const metadata = {
    title: 'Edit Form 15'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form15EditView unitId={params.id} />;
  }