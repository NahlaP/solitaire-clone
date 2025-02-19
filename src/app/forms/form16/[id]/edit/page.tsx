import { Form16EditView } from "src/sections/forms/form16/view/form16-edit-view";

export const metadata = {
    title: 'Form 16 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form16EditView unitId={params.id} />;
  }