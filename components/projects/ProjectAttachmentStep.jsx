// components/projects/ProjectAttachmentStep.jsx
'use client';

import { Upload, FileText, X } from 'lucide-react';
import { useState } from 'react';

export default function ProjectAttachmentStep({ formData, updateFormData }) {
  const [dragActive, setDragActive] = useState(false);

  const mockFiles = [
    { id: 1, name: 'UI/UX Design Templates.zip', size: '2.5 MB', type: 'zip', color: 'bg-green-500' },
    { id: 2, name: 'UI/UX Design Templates.png', size: '1.8 MB', type: 'png', color: 'bg-pink-500' },
    { id: 3, name: 'UI/UX Design Templates.pdf', size: '890 KB', type: 'pdf', color: 'bg-red-500' },
    { id: 4, name: 'UI/UX Design Templates.psd', size: '3.2 MB', type: 'psd', color: 'bg-cyan-500' },
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Handle file upload
      console.log('Files dropped:', e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      // Handle file upload
      console.log('Files selected:', e.target.files);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Attachment files
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        If you need more info, please check <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">help center</a>
      </p>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/30'
        }`}
      >
        <input
          type="file"
          multiple
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Upload Document
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Drag and drop files here or click to browse
          </p>
          <button
            type="button"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Choose Files
          </button>
        </div>
      </div>

      {/* Uploaded Files */}
      <div className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockFiles.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className={`w-12 h-12 ${file.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-bold text-xs uppercase">
                  {file.type}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  PROJECT • {file.type.toUpperCase()} • {file.size}
                </p>
              </div>
              <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
                <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
