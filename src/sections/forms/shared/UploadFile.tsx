/* eslint-disable react/prop-types */ // TODO: upgrade to latest eslint tooling

import { Card, CardHeader, Divider } from "@mui/material";
import { useCallback } from "react";
import { UseFormSetValue } from "react-hook-form";
import { Field } from "src/components/hook-form";

interface Props {
  name: string;
  label: string;
  setValue: UseFormSetValue<any>;
}

const UploadFile:React.FC<Props> = ({
  name,
  label,
  setValue
}) => {

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, { preview: URL.createObjectURL(file) });

      if (file) {
        setValue(name, newFile as any, { shouldValidate: true });
      }
    },
    [setValue, name]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

  return (
    <Card>
      <CardHeader title={label} sx={{ mb: 3 }} />
      <Divider />

      <Field.Upload
        name={name}
        multiple
        maxSize={3145728}
        onDrop={handleDrop}
        onDelete={handleRemoveFile}
      />
    </Card>
  );
}

export default UploadFile;