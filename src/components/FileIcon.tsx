import React from 'react';
import { type FileExtension } from '../data/portfolioData';
import {
  FileText,
  FileCode2,
  Cpu,
  FileJson,
  ScrollText,
  Terminal,
  BookOpenCheck,
} from 'lucide-react';

interface FileIconProps {
  extension: FileExtension;
  className?: string;
}

export const FileIcon: React.FC<FileIconProps> = ({ extension, className = 'w-4 h-4' }) => {
  switch (extension) {
    case 'md':
      return <FileText className={`${className} text-[#58A6FF]`} />;
    case 'py':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C8.4 2 8.7 3.5 8.7 3.5v2.3h3.4v.7H6.8S4 6.2 4 9.9c0 3.7 2.4 3.6 2.4 3.6h1.4v-1.8s-.1-2.4 2.4-2.4h4.1s2.3.1 2.3-2.2V4.3S17 2 11.9 2Zm-1.8 1.5a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#58A6FF"
          />
          <path
            d="M12.1 22c3.5 0 3.2-1.5 3.2-1.5v-2.3h-3.4v-.7h5.3s2.8.3 2.8-3.4c0-3.7-2.4-3.6-2.4-3.6h-1.4v1.8s.1 2.4-2.4 2.4H9.7s-2.3-.1-2.3 2.2v2.8S7 22 12.1 22Zm1.8-1.5a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"
            fill="#D29922"
          />
        </svg>
      );
    case 'ino':
      return <Cpu className={`${className} text-[#D29922]`} />;
    case 'js':
      return <FileCode2 className={`${className} text-[#E3B341]`} />;
    case 'pdf':
      return <BookOpenCheck className={`${className} text-[#FF7B72]`} />;
    case 'json':
      return <FileJson className={`${className} text-[#3FB950]`} />;
    case 'log':
      return <ScrollText className={`${className} text-[#A371F7]`} />;
    case 'sh':
      return <Terminal className={`${className} text-[#3FB950]`} />;
    default:
      return <FileText className={`${className} text-[#8B949E]`} />;
  }
};
