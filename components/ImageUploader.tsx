
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  previewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, previewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageUpload(event.target.files[0]);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      onImageUpload(event.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="bg-gray-800/50 p-4 rounded-lg">
      <label htmlFor="image-upload" className="block text-sm font-medium text-gray-300 mb-2">
        1. Upload Image
      </label>
      <div
        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="space-y-1 text-center">
          {previewUrl ? (
            <img src={previewUrl} alt="Preview" className="mx-auto h-32 w-auto object-contain rounded-md" />
          ) : (
            <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
          )}
          <div className="flex text-sm text-gray-500">
            <p className="pl-1">
              {previewUrl ? 'Click to change image or ' : ''}
              Drag 'n' drop an image here, or click to select a file
            </p>
          </div>
          <p className="text-xs text-gray-600">PNG, JPG, WEBP up to 10MB</p>
        </div>
        <input
          id="image-upload"
          name="image-upload"
          type="file"
          className="sr-only"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/webp"
        />
      </div>
    </div>
  );
};

export default ImageUploader;
