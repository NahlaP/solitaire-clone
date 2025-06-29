import { IUpload } from 'src/types/base';

const findImage = (id: string, files: IUpload[]): string => {
  const findFile = files.find((file) => file.field === id);
  if (findFile) {
    return findFile.downloadUrl;
  }

  return '';
};

export default findImage;
