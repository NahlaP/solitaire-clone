import { HistoricalDataView } from 'src/sections/forms/historicalData/view';
import { NotFoundView } from 'src/sections/error';
import { IPostPtlf } from 'src/types/ptlf';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';
import { baseURL } from 'src/utils/aws-axios';

interface Props {
  params: { id: string };
}

export const dynamic = 'force-dynamic';

export default async function Page({ params: { id } }: Props) {
  const fetchPLTF = async (): Promise<PtlfDashboard | null> => {
    const response = await fetch(`${baseURL}/dashboard/unit/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as PtlfDashboard;

    if (!data.unitDetailsWidget) return null;

    return data;
  };

  const fetchPLTFData = await fetchPLTF();

  if (!fetchPLTFData) return <NotFoundView hideLayout />;

  return (
    <HistoricalDataView
      data={fetchPLTFData.unitDetailsWidget as unknown as IPostPtlf}
      unitId={id}
    />
  );
}
