'use client';

import { useState, useRef, useEffect } from 'react';
import { useEdit } from '@/context/EditContext';

interface EditableTextProps {
  contentKey: string;
  className?: string;
  placeholder?: string;
  multiline?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export default function EditableText({
  contentKey,
  className = '',
  placeholder = 'Cliquez pour éditer',
  multiline = false,
  as: Component = 'p',
}: EditableTextProps) {
  const { isEditMode, content, updateContent } = useEdit();
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  // Get nested value from content using dot notation
  const getValue = (): string => {
    const keys = contentKey.split('.');
    let value: any = content;
    for (const key of keys) {
      value = value?.[key];
    }
    return typeof value === 'string' ? value : '';
  };

  const value = getValue();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (isEditMode) {
      setLocalValue(value);
      setIsEditing(true);
    }
  };

  const handleBlur = () => {
    if (localValue.trim() !== value) {
      updateContent(contentKey, localValue.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleBlur();
    } else if (e.key === 'Escape') {
      setLocalValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    const InputComponent = multiline ? 'textarea' : 'input';
    return (
      <InputComponent
        ref={inputRef as any}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`${className} bg-yellow-100 border-2 border-yellow-400 rounded px-2 py-1 outline-none focus:border-yellow-600 w-full`}
        placeholder={placeholder}
        rows={multiline ? 3 : undefined}
      />
    );
  }

  return (
    <Component
      onClick={handleClick}
      className={`${className} ${
        isEditMode
          ? 'cursor-pointer hover:bg-yellow-50 hover:outline hover:outline-2 hover:outline-yellow-400 hover:outline-dashed rounded px-2 py-1 transition-all relative group'
          : ''
      }`}
    >
      {value || (isEditMode ? placeholder : '')}
      {isEditMode && (
        <span className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-yellow-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">
          ✏️ Cliquez pour éditer
        </span>
      )}
    </Component>
  );
}
