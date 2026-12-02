import { useState, useRef, useCallback, type DragEventHandler } from 'react';

interface DragDropState {
  isDragActive: boolean;
  isDragOver: boolean;
  draggedFiles: File[];
  dragCounter: number;
}

interface UseDragDropOptions {
  accept?: string[];
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number;
  onDrop?: (files: File[]) => void;
  onDragEnter?: (event: DragEvent) => void;
  onDragLeave?: (event: DragEvent) => void;
  onDragOver?: (event: DragEvent) => void;
  onError?: (error: string) => void;
}

function validateFile(
  file: File,
  accept?: string[],
  maxSize?: number
): string | null {
  if (accept && accept.length > 0) {
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    const mimeType = file.type;

    const isAccepted = accept.some((type) => {
      if (type.startsWith('.')) {
        return fileExtension === type.toLowerCase();
      }
      if (type.includes('*')) {
        const [mainType] = type.split('/');
        return mimeType.startsWith(mainType + '/');
      }
      return mimeType === type;
    });

    if (!isAccepted) {
      return `File type ${file.type} is not accepted. Allowed: ${accept.join(', ')}`;
    }
  }

  if (maxSize && file.size > maxSize) {
    return `File "${file.name}" exceeds max size of ${(maxSize / 1024 / 1024).toFixed(1)}MB`;
  }

  return null;
}

export function useDragDrop(options: UseDragDropOptions = {}) {
  const {
    accept,
    multiple = true,
    maxFiles = Infinity,
    maxSize,
    onDrop,
    onDragEnter,
    onDragLeave,
    onDragOver,
    onError,
  } = options;

  const [state, setState] = useState<DragDropState>({
    isDragActive: false,
    isDragOver: false,
    draggedFiles: [],
    dragCounter: 0,
  });

  const dragCounterRef = useRef(0);

  const processFiles = useCallback(
    (fileList: FileList) => {
      const allFiles = Array.from(fileList);
      const files = multiple ? allFiles : allFiles.slice(0, 1);
      const validFiles: File[] = [];
      const errors: string[] = [];

      const remaining = maxFiles - validFiles.length;

      for (const file of files.slice(0, remaining)) {
        const error = validateFile(file, accept, maxSize);
        if (error) {
          errors.push(error);
        } else {
          validFiles.push(file);
        }
      }

      if (files.length > maxFiles) {
        errors.push(`Only ${maxFiles} files allowed`);
      }

      if (errors.length > 0) {
        onError?.(errors.join('\n'));
      }

      if (validFiles.length > 0) {
        setState((prev) => ({ ...prev, draggedFiles: validFiles }));
        onDrop?.(validFiles);
      }
    },
    [accept, maxFiles, maxSize, multiple, onDrop, onError]
  );

  const handleDragEnter = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounterRef.current++;

      if (e.dataTransfer?.types.includes('Files')) {
        setState((prev) => ({
          ...prev,
          isDragActive: true,
          isDragOver: true,
          dragCounter: dragCounterRef.current,
        }));
        onDragEnter?.(e);
      }
    },
    [onDragEnter]
  );

  const handleDragLeave = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounterRef.current--;

      if (dragCounterRef.current === 0) {
        setState((prev) => ({
          ...prev,
          isDragActive: false,
          isDragOver: false,
          dragCounter: 0,
        }));
      }
      onDragLeave?.(e);
    },
    [onDragLeave]
  );

  const handleDragOver = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
      onDragOver?.(e);
    },
    [onDragOver]
  );

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounterRef.current = 0;

      setState((prev) => ({
        ...prev,
        isDragActive: false,
        isDragOver: false,
        dragCounter: 0,
      }));

      if (e.dataTransfer?.files) {
        processFiles(e.dataTransfer.files);
      }
    },
    [processFiles]
  );

  const reset = useCallback(() => {
    setState({
      isDragActive: false,
      isDragOver: false,
      draggedFiles: [],
      dragCounter: 0,
    });
    dragCounterRef.current = 0;
  }, []);

  return {
    ...state,
    reset,
    processFiles,
    getRootProps: () => ({
      onDragEnter: handleDragEnter as unknown as DragEventHandler<HTMLElement>,
      onDragLeave: handleDragLeave as unknown as DragEventHandler<HTMLElement>,
      onDragOver: handleDragOver as unknown as DragEventHandler<HTMLElement>,
      onDrop: handleDrop as unknown as DragEventHandler<HTMLElement>,
    }),
  };
}

export default useDragDrop;
