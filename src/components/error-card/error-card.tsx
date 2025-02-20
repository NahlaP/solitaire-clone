import { Card, CardContent, CardHeader } from "@mui/material";
interface Props {
  fileUrl: string;
}

const PDFViewer:React.FC<Props> = ({
  fileUrl
}) => {
  return (
    <Card>
      <CardHeader title="Uploaded Concept Design" />
      <CardContent style={{ height: '800px' }}>
        <iframe
          src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
          width="100%"
          height="100%"
          style={{ border: 'none' }}
        />
      </CardContent>      
    </Card>
  )
}

export default PDFViewer;