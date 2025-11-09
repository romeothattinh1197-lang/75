import React, { useState, useEffect } from 'react';
import { ImageFile, ConversionStatus } from '../types';

interface ImagePreviewCardProps {
  file: ImageFile;
}

const Spinner: React.FC = () => (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

const SuccessIcon: React.FC = () => (
    <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1 text-white shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
    </div>
);

const ErrorIcon: React.FC<{ message: string }> = ({ message }) => (
    <div className="absolute inset-0 bg-red-800 bg-opacity-70 flex flex-col items-center justify-center text-white p-2 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <span className="text-xs font-semibold">{message}</span>
    </div>
);

const PlaceholderIcon: React.FC = () => (
    <div className="p-2 text-gray-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-1/2 w-1/2 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    </div>
);

// This component attempts to render the original HEIC file.
// If the browser can't (e.g., Chrome), it falls back to a placeholder.
const InstantPreview: React.FC<{ file: ImageFile }> = ({ file }) => {
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [file.id]);

    if (hasError) {
        return <PlaceholderIcon />;
    }

    return (
        <img
            src={file.originalUrl}
            alt={file.originalFile.name}
            className="w-full h-full object-cover"
            onError={() => setHasError(true)}
        />
    );
};

const ImagePreviewCard: React.FC<ImagePreviewCardProps> = ({ file }) => {
  return (
    <div className="relative group bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden aspect-square flex flex-col">
        <div className="relative w-full h-full flex items-center justify-center bg-slate-100">
            {file.status === ConversionStatus.SUCCESS && file.convertedUrl ? (
                <img src={file.convertedUrl} alt={file.originalFile.name} className="w-full h-full object-cover" />
            ) : (
                 <InstantPreview file={file} />
            )}
            {file.status === ConversionStatus.CONVERTING && <Spinner />}
            {file.status === ConversionStatus.SUCCESS && <SuccessIcon />}
            {file.status === ConversionStatus.ERROR && <ErrorIcon message={file.error!} />}
        </div>
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 truncate transition-opacity duration-300 opacity-100 group-hover:opacity-100">
        {file.originalFile.name}
      </div>
    </div>
  );
};

export default ImagePreviewCard;