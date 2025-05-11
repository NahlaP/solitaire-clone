import { FILEAPI, FILEAPITYPE, IFile } from 'src/types/official/file'
import awsAxios from 'src/utils/aws-axios'
import { create } from 'zustand'

interface FileStore {
 files: IFile[];
 fileTypes: Record<string, string>;
 fetchFiles: () => Promise<void>;
 fetchFileTypes: () => Promise<void>;
 deleteFile: (fileKey: string) => Promise<void>;
}

export const useFileStore = create<FileStore>((set) => ({
  files: [],
  fileTypes: {

  },
  fetchFiles: async () => {
    try {
      const { data } = await awsAxios.get(FILEAPI);

      const response = data as Record<string, IFile[]>;

      const files = Object.values(response).flat();


      set({ files: files.map((item, id) => ({
        ...item,
        id: item.fileKey
      }))});

    } catch (error) {
      console.error('Error fetching files:', error)
    }
  },
  fetchFileTypes: async () => {
    try {
      const { data } = await awsAxios.get(FILEAPITYPE);

      const response = data as Record<string, string>;

      set({ fileTypes: response });

    } catch (error) {
      console.error('Error fetching file types:', error)
    }
  },
  deleteFile: async (fileKey: string) => {
    try {
      await awsAxios.delete(`${FILEAPI}`, {
        data: {
          fileKeys: [fileKey],
        }
      });
      set((state) => ({
        files: state.files.filter((file) => file.fileKey !== fileKey),
      }));
    } catch (error) {
      console.error('Error deleting file:', error);
    }
  },
}))