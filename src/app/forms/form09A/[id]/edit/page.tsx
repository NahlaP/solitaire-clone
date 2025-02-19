import { Form09AEditView } from "src/sections/forms/form09A/view";

export const metadata = {
    title: 'Edit Form 09A'
  };
  
  type Props = {
    params: {id: string};
  };
  
  export default function Page( { params: {id} }: Props ){
    return <Form09AEditView unitId={id} />;
  }