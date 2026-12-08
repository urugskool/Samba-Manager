import React from 'react';
import { School } from '../types/carnaval';
import { getActiveSchoolPavilhaoImage } from '../services/pavilhaoStorageService';
import { cleanSchoolName } from '../utils/schoolNameUtils';

interface SchoolPavilhaoBadgeProps {
  school: School;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  showEmbroideredTag?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  title?: string;
}

const SIZE_CLASSES: Record<NonNullable<SchoolPavilhaoBadgeProps['size']>, string> = {
  xs: 'w-7 h-[19px] rounded-[4px]',
  sm: 'w-10 h-[27px] rounded-md',
  md: 'w-16 h-[43px] rounded-lg',
  lg: 'w-32 sm:w-40 aspect-[3/2] rounded-xl'
};

export const SchoolPavilhaoBadge: React.FC<SchoolPavilhaoBadgeProps> = ({
  school,
  size = 'sm',
  className = '',
  showEmbroideredTag = false,
  onClick,
  title
}) => {
  const imageSrc = getActiveSchoolPavilhaoImage(school);
  if (!imageSrc) return null;

  const isEmbroidered = school.customPavilhaoActiveView !== 'original' && Boolean(school.customPavilhaoEmbroidered);
  const schoolName = cleanSchoolName(school);

  return (
    <div
      onClick={onClick}
      title={title || `Pavilhão ${isEmbroidered ? 'Bordado' : 'Oficial'} — ${schoolName}`}
      className={`relative overflow-hidden border border-amber-400/50 bg-slate-950 shadow-md shrink-0 ${
        SIZE_CLASSES[size]
      } ${onClick ? 'cursor-pointer hover:scale-[1.03] hover:border-amber-300 transition' : ''} ${className}`}
    >
      <img
        src={imageSrc}
        alt={`Pavilhão de ${schoolName}`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover block"
      />
      {showEmbroideredTag && isEmbroidered && (
        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-black uppercase tracking-wider text-amber-300 border border-amber-400/40 backdrop-blur-sm">
          Bordado
        </span>
      )}
    </div>
  );
};
