import { Form07EditView } from "src/sections/forms/form07/view";

export const metadata = {
    title: 'Form 07 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params:{id} }: Props ){
    return <Form07EditView unitId={id} />;
  }