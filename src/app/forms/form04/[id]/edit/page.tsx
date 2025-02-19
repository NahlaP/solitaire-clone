import { Form04EditView } from "src/sections/forms/form04/view";

export const metadata = {
    title: 'Form 04 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form04EditView unitId={id} />;
  }