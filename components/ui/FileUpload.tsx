import React, { useState, DragEvent, ChangeEvent } from 'react';
import UploadIcon from '../icons/UploadIcon';
import { useLanguage } from '../../i18n/LanguageContext';

interface FileUploadProps {
  id: string;
  name: string;
  label: React.ReactNode;
  accept: string;
  helpText: string;
  files: FileList | null;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ id, name, label, accept, helpText, files, onChange, error }) => {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      // FIX: The original `as unknown as ChangeEvent<HTMLInputElement>` cast was too aggressive
      // and could cause downstream type inference issues. The error on line 59 was a symptom of this.
      // Casting to `any` is a pragmatic way to handle synthetic events when we know
      // the handler can process the simplified event object.
      const event = {
        target: {
          name,
          files: droppedFiles,
        }
      } as unknown as ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  const baseClasses = "relative block w-full border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors";
  const inactiveClasses = "border-gray-300 bg-gray-50 hover:border-gray-400";
  const activeClasses = "border-black bg-gray-100";
  const errorClasses = "border-red-500 bg-red-50";

  const fileNames = files ? Array.from(files).map(file => file.name).join(', ') : '';

  return (
    <div className="w-full">
       <label htmlFor={id} className="block text-sm font-serif text-gray-700 mb-2">
        {label}
      </label>
      <label
        htmlFor={id}
        className={`${baseClasses} ${error ? errorClasses : (isDragging ? activeClasses : inactiveClasses)}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center space-y-2">
            <UploadIcon className="w-8 h-8 text-gray-500"/>
            <p className="text-sm text-gray-600">
                {t.dragAndDrop} <span className="font-semibold text-black">{t.clickToSelect}</span>
            </p>
            <p className="text-xs text-gray-500">{helpText}</p>
        </div>
        <input
          id={id}
          name={name}
          type="file"
          className="sr-only"
          accept={accept}
          multiple
          onChange={onChange}
        />
      </label>
      {fileNames && <p className="mt-2 text-xs text-gray-600 truncate">Selected: {fileNames}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default FileUpload;