import { Form03EditView } from "src/sections/forms/form03/view";

export const metadata = {
    title: 'Form 03 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form03EditView unitId={id} />
  }