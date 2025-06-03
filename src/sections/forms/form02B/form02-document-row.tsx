// @mui
import { useTheme } from '@mui/material/styles';
import Tooltip from '@mui/material/Tooltip';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';

// components
import { Iconify } from 'src/components/iconify';
import { IFormAttachment } from 'src/types/forms/form';
// import AttachDocumentDialog from './form02-attach-dialog';
import { useBoolean } from 'src/hooks/use-boolean';

type DocumentRowProps = {
  row: IFormAttachment;
  onAttach: (attachment: IFormAttachment) => void;
  onRemove: (id: number) => void;
};

export default function DocumentRow({ row, onRemove, onAttach }: DocumentRowProps) {
  const attach = useBoolean();

  const handleRemove = () => {
    // popover.onClose();
    // console.info('DELETE', row.id);
    row.fileName = '';
    onRemove(row.id);
  };

  const handleDrop = (attachment: File) => {
    row.fileName = attachment.name;
    const newId = row.fileName.replace(/[^A-Z0-9]+/gi, '_');
    const newAttachment = {
      id: row.id,
      document: row.document,
      fileName: row.fileName,
      fileId: newId,
      file: attachment,
    };
    onAttach(newAttachment);
  };

  return (
    <>
      <TableRow>
        <TableCell>{row.document}</TableCell>
        <TableCell>{row.fileName}</TableCell>
        <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
          {!row.fileName && (
            <Tooltip title="Attach file" placement="top" arrow>
              <IconButton color="default" onClick={attach.onTrue}>
                <Iconify icon="eva:cloud-upload-fill" />
              </IconButton>
            </Tooltip>
          )}
          {row.fileName && (
            <Tooltip title="Remove attachment" placement="top" arrow>
              <IconButton color="default" onClick={handleRemove}>
                <Iconify icon="eva:trash-2-fill" />
              </IconButton>
            </Tooltip>
          )}
          {row.fileName && (
            <Tooltip title="View attachment" placement="top" arrow>
              <IconButton color="default" onClick={() => {}}>
                <Iconify icon="eva:eye-fill" />
              </IconButton>
            </Tooltip>
          )}
        </TableCell>
      </TableRow>
    </>
  );
}
