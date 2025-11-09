
import React from 'react';
import { ImageFile } from '../types';
import ImagePreviewCard from './ImagePreviewCard';

interface ImageGridProps {
  files: ImageFile[];
}

const ImageGrid: React.FC<ImageGridProps> = ({ files }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">
      {files.map(file => (
        <ImagePreviewCard key={file.id} file={file} />
      ))}
    </div>
  );
};

export default ImageGrid;
