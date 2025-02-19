import { Form09EditView } from "src/sections/forms/form09/view";

export const metadata = {
    title: 'Form 09 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form09EditView unitId={id} />;
  }