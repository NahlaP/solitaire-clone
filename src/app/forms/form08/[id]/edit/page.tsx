import { Form08EditView } from "src/sections/forms/form08/view/form08-edit-view";

export const metadata = {
    title: 'Edit Form 08'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params:{id} }: Props ){
    return <Form08EditView unitId={id} />;
  }