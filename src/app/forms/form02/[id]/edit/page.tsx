import { Form02EditView } from "src/sections/forms/form02/view";

export const metadata = {
    title: "Edit Form 02"
  }
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form02EditView unitId={id} />;
  }
  