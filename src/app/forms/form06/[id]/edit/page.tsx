import { Form06EditView } from "src/sections/forms/form06/view";

export const metadata = {
    title: 'Form 06 | Tory Burch'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params:{id} }: Props ){
    return <Form06EditView unitId={id} />;
  }