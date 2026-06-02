'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface ImageUploaderProps {
  onImageSelect: (base64: string, file: File) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = (e.target?.result as string).split(',')[1];
      onImageSelect(base64, file);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) processFile(file);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`
        relative w-full min-h-48 rounded-2xl border-4 border-dashed cursor-pointer
        flex flex-col items-center justify-center gap-3 transition-all duration-200
        ${dragging
          ? 'border-[#FF8FAB] bg-[#FFF0F4] scale-[1.01]'
          : preview
            ? 'border-[#FFB7C5] bg-[#FFF8FA]'
            : 'border-[#FFB7C5] bg-white hover:bg-[#FFF0F4]'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processFile(file);
        }}
      />
      {preview ? (
        <div className="relative w-full h-48">
          <Image
            src={`data:image/jpeg;base64,${preview}`}
            alt="업로드된 문제"
            fill
            className="object-contain rounded-xl"
          />
        </div>
      ) : (
        <>
          <span className="text-5xl">🌸</span>
          <p className="text-[#C04060] font-bold text-center">
            문제 사진을 여기에 드래그하거나<br />클릭해서 업로드해요!
          </p>
          <p className="text-[#FFB7C5] text-sm">JPG, PNG, WEBP 지원</p>
        </>
      )}
    </div>
  );
}
