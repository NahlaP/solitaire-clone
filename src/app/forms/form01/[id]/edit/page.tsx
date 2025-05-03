import { getFormInformation } from "src/lib/api";
import { Form01EditView } from "src/sections/forms/form01/view";

export const metadata = {
  // WILL BE CHANGED AFTER THIS DEMO
  title: "PTLF | Nike"
}

type Props = {
  params: {id: string};
};

export default async function Page( { params: { id } }: Props ){

  const data = await getFormInformation(id, 1);

  console.log("Form data", data);

  return <Form01EditView unitId={id} currentForm01={data} />
}
