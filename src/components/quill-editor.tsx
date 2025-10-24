"use client";

import React, { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';
import Script from 'next/script';
import { Skeleton } from './ui/skeleton';

declare global {
  interface Window {
    Quill: any;
  }
}

export interface QuillEditorRef {
  getHtml: () => string;
}

const QuillEditor = forwardRef<QuillEditorRef, {}>((props, ref) => {
  const [isQuillLoaded, setIsQuillLoaded] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const quillInstance = useRef<any>(null);

  useEffect(() => {
    if (!isQuillLoaded || !editorRef.current || quillInstance.current) return;

    quillInstance.current = new window.Quill(editorRef.current, {
      theme: 'snow',
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline', 'strike'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          ['link', 'image'],
        ],
      },
      placeholder: 'Start writing your masterpiece...',
    });

    quillInstance.current.setContents([
      { insert: 'Welcome to QuillSync!', attributes: { header: 2 } },
      { insert: '\n' },
      { insert: 'This is a rich text editor. ' },
      { insert: 'Start typing to see the magic happen.', attributes: { italic: true } },
      { insert: '\n' },
    ]);
  }, [isQuillLoaded]);

  useImperativeHandle(ref, () => ({
    getHtml: () => {
      return quillInstance.current?.root.innerHTML ?? '';
    },
  }));

  return (
    <>
      <Script
        src="https://cdn.quilljs.com/1.3.6/quill.js"
        strategy="lazyOnload"
        onLoad={() => setIsQuillLoaded(true)}
      />
      <div className="bg-card rounded-lg shadow-sm border border-border">
        {!isQuillLoaded ? (
          <div className="space-y-px overflow-hidden rounded-lg">
            <Skeleton className="h-[41px] w-full rounded-b-none" />
            <Skeleton className="h-[350px] w-full rounded-t-none" />
          </div>
        ) : (
          <div
            ref={editorRef}
            style={{ height: '350px' }}
            className="[&_.ql-toolbar]:rounded-t-lg [&_.ql-toolbar]:border-0 [&_.ql-toolbar]:border-b [&_.ql-container]:border-0"
          />
        )}
      </div>
    </>
  );
});

QuillEditor.displayName = 'QuillEditor';

export default QuillEditor;
