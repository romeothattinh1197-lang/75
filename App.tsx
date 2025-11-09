import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { ImageFile, ConversionStatus } from './types';
import FileUploader from './components/FileUploader';
import ImageGrid from './components/ImageGrid';
import ActionButtons from './components/ActionButtons';
import Header from './components/Header';
import Footer from './components/Footer';

// By processing files in controlled batches, we prevent overloading the browser's CPU,
// which leads to a more responsive UI and faster overall completion time for large sets of files.
const CONCURRENCY_LIMIT = 8;

const App: React.FC = () => {
  const [imageFiles, setImageFiles] = useState<ImageFile[]>([]);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  const handleFilesSelected = useCallback((files: FileList) => {
    const newFiles: ImageFile[] = Array.from(files)
      .filter(file => file.type === 'image/heic' || file.type === 'image/heif' || file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif'))
      .map(file => ({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        originalFile: file,
        originalUrl: URL.createObjectURL(file), // Create a URL for instant preview
        status: ConversionStatus.PENDING, // Add to queue as PENDING
      }));

    if (newFiles.length === 0) return;

    // Add new files to the state to show them in the UI immediately
    setImageFiles(prevFiles => [...prevFiles, ...newFiles]);
  }, []);

  const processFile = useCallback(async (fileToProcess: ImageFile) => {
    try {
      const conversionResult = await heic2any({ blob: fileToProcess.originalFile, toType: "image/png" });
      const finalBlob = (Array.isArray(conversionResult) ? conversionResult[0] : conversionResult) as Blob;
      const convertedUrl = URL.createObjectURL(finalBlob);
      
      setImageFiles(prev =>
        prev.map(f =>
          f.id === fileToProcess.id
            ? {
                ...f,
                status: ConversionStatus.SUCCESS,
                convertedBlob: finalBlob,
                convertedUrl: convertedUrl,
              }
            : f
        )
      );
    } catch (error) {
      console.error("Conversion error for file:", fileToProcess.originalFile.name, error);
      
      let errorMessage = "Conversion failed.";
      if (error instanceof Error && error.message) {
        errorMessage = error.message;
      } else if (typeof error === 'string' && error.length > 0) {
        errorMessage = error;
      } else {
        errorMessage = "File may be corrupt or unsupported.";
      }

      setImageFiles(prev =>
        prev.map(f =>
          f.id === fileToProcess.id
            ? {
                ...f,
                status: ConversionStatus.ERROR,
                error: errorMessage,
              }
            : f
        )
      );
    }
  }, []);

  useEffect(() => {
    // This effect manages the conversion queue
    const convertingCount = imageFiles.filter(f => f.status === ConversionStatus.CONVERTING).length;
    const pendingFiles = imageFiles.filter(f => f.status === ConversionStatus.PENDING);
    
    const slotsToFill = CONCURRENCY_LIMIT - convertingCount;
    
    if (pendingFiles.length > 0 && slotsToFill > 0) {
      const filesToStart = pendingFiles.slice(0, slotsToFill);
      
      // Mark files as 'CONVERTING' to show the spinner
      setImageFiles(prev =>
        prev.map(f =>
          filesToStart.some(startFile => startFile.id === f.id)
            ? { ...f, status: ConversionStatus.CONVERTING }
            : f
        )
      );
      
      // Start the actual conversion process for the batch
      filesToStart.forEach(file => processFile(file));
    }
  }, [imageFiles, processFile]);

  const handleDownloadAll = useCallback(async () => {
    const filesToZip = imageFiles.filter(
      f => f.status === ConversionStatus.SUCCESS && f.convertedBlob
    );

    if (filesToZip.length === 0) return;

    setIsZipping(true);

    try {
      const zip = new JSZip();
      filesToZip.forEach(file => {
        const newFileName = file.originalFile.name.replace(/\.(heic|heif)$/i, '.png');
        zip.file(newFileName, file.convertedBlob!);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, 'converted_images.zip');
    } catch (error) {
      console.error("Error creating ZIP file:", error);
      alert("There was an error creating the ZIP file. Please try again.");
    } finally {
      setIsZipping(false);
    }
  }, [imageFiles]);

  const handleClearAll = useCallback(() => {
    imageFiles.forEach(file => {
        if (file.convertedUrl) {
            URL.revokeObjectURL(file.convertedUrl);
        }
        if (file.originalUrl) {
            URL.revokeObjectURL(file.originalUrl);
        }
    });
    setImageFiles([]);
  }, [imageFiles]);


  const successfulConversions = useMemo(() => {
    return imageFiles.filter(f => f.status === ConversionStatus.SUCCESS).length;
  }, [imageFiles]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-slate-800">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 w-full">
        <div className="max-w-5xl mx-auto">
          <FileUploader onFilesSelected={handleFilesSelected} />
          {imageFiles.length > 0 && (
            <div className="mt-8">
              <ActionButtons
                successfulConversions={successfulConversions}
                isZipping={isZipping}
                onDownloadAll={handleDownloadAll}
                onClearAll={handleClearAll}
                totalFiles={imageFiles.length}
              />
              <ImageGrid files={imageFiles} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;