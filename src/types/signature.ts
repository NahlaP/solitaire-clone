export interface IAddSignature {
  userId: string;
  name: string;
  dateSigned: string;
  field: string;
  downloadUrl?: string;
  id?: string;
}

export interface ISignatureUrls {
  signatureId: string;
  userId: string;
  name: string;
  field: string;
  fileKey: string;
  copiedFromProfile: boolean;
  originalFileKey?: string;
  downloadUrl: string;
  dateSigned: string;
}
