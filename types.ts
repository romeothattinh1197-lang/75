// Declare global variables for libraries loaded via CDN
// FIX: Since this file contains exports, it's treated as a module. Declarations must be wrapped in `declare global` to be available application-wide.
declare global {
  var heic2any: (options: { blob: Blob, toType?: string, quality?: number }) => Promise<Blob>;
  var JSZip: any;
  var saveAs: (blob: Blob, filename: string) => void;
}

export enum ConversionStatus {
  PENDING = 'PENDING',
  CONVERTING = 'CONVERTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ImageFile {
  id: string;
  originalFile: File;
  originalUrl: string;
  convertedBlob?: Blob;
  convertedUrl?: string;
  status: ConversionStatus;
  error?: string;
}