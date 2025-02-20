import { Form19EditView } from "src/sections/forms/form19/view";

export const metadata = {
    title: 'Edit Form 19'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params }: Props ){
    return <Form19EditView unitId={params.id} />;
  }