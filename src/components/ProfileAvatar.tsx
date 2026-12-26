import { useState } from 'react';
import { DEVELOPER } from '../data/portfolio';

interface ProfileAvatarProps {
  sizeClass?: string;
}

export function ProfileAvatar({ sizeClass = 'h-16 w-16' }: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border border-[#E5E7EB] bg-white ${sizeClass}`}
    >
      {!imgError ? (
        <img
          src={DEVELOPER.profileImage}
          alt={`${DEVELOPER.name} portrait`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-[82%_42%] scale-[1.06]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#EFF6FF] font-display text-lg font-semibold text-[#1D4ED8]">
          SB
        </div>
      )}
    </div>
  );
}
