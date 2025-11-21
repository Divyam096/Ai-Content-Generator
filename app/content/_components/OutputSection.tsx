"use client"

import React, { useRef } from 'react'
import dynamic from 'next/dynamic'
import { CopyIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ToastEditor = dynamic(() => import('./ToastEditor'), { ssr: false });

interface OutputSectionProps {
  aiOutput?: string;
}

export default function OutputSection({ aiOutput }: OutputSectionProps) {
  const editorRef: any = useRef(null);

  const handleCopy = async () => {
    try {
      if (editorRef?.current?.getInstance) {
        const instance = editorRef.current.getInstance();
        const markdown = instance.getMarkdown ? instance.getMarkdown() : '';
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(markdown || aiOutput || '');
        } else {
          // fallback
          const textarea = document.createElement('textarea');
          textarea.value = markdown || aiOutput || '';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
      } else {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(aiOutput || '');
        }
      }
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  return (
    <div className="bg-white shadow-lg border rounded-lg">
      <div className="flex justify-between items-center p-5">
        <h2>Your Result</h2>
        <Button onClick={handleCopy}><CopyIcon/>Copy</Button>
      </div>

      {/* Use the client-only ToastEditor which will update its content when `aiOutput` changes */}
      <ToastEditor editorRef={editorRef} aiOutput={aiOutput} />
    </div>
  );
}