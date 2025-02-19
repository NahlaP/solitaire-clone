import { Form01EditView } from "src/sections/forms/form01/view";
import PTLF from "../../../../../_mock/_units/GF-09/FORM01.json";

export const metadata = {
  // WILL BE CHANGED AFTER THIS DEMO
  title: "PTLF | Tory Burch"
}

type Props = {
  params: {id: string};
};

export default function Page( { params: { id } }: Props ){
  
  return <Form01EditView unitId={id} currentForm01={PTLF} />
}
