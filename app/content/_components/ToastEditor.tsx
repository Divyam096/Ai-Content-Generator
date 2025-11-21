"use client"

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Client-only editor component - ensure it never runs on server
const Editor = dynamic(
  () => {
    // Prevent any server-side evaluation
    if (typeof window === "undefined" || typeof self === "undefined") {
      return Promise.resolve(() => null);
    }
    return import("@toast-ui/react-editor").then((mod) => mod.Editor);
  },
  {
    ssr: false,
  }
);

interface ToastEditorProps {
  initialValue?: string;
  onChange?: () => void;
  editorRef: React.RefObject<any>;
  aiOutput?: string;
}

export default function ToastEditor({
  initialValue = "Your result will appear here",
  onChange,
  editorRef,
  aiOutput,
}: ToastEditorProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Only run on client side after mount
    if (typeof window !== "undefined" && typeof self !== "undefined") {
      setIsClient(true);
      // Load CSS only on client
      import("@toast-ui/editor/dist/toastui-editor.css");
    }
  }, []);

  useEffect(() => {
    if (!isClient || !aiOutput) {
      return;
    }

    console.log("ToastEditor: Updating content, aiOutput length:", aiOutput.length);
    
    // Wait a bit for editor to be ready if it's not immediately available
    const updateEditor = () => {
      if (!editorRef.current) {
        console.log("ToastEditor: Editor ref not ready, retrying...");
        setTimeout(updateEditor, 100);
        return;
      }

      try {
        const editorInstance = editorRef.current.getInstance();
        if (editorInstance) {
          console.log("ToastEditor: Setting markdown content");
          editorInstance.setMarkdown(aiOutput);
          console.log("ToastEditor: Markdown set successfully");
        } else {
          console.warn("ToastEditor: Editor instance not available, retrying...");
          setTimeout(updateEditor, 100);
        }
      } catch (error) {
        console.error("Error setting markdown:", error);
      }
    };

    // Small delay to ensure editor is fully initialized
    const timeoutId = setTimeout(updateEditor, 50);
    
    return () => clearTimeout(timeoutId);
  }, [aiOutput, editorRef, isClient]);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-[600px] border rounded-lg bg-gray-50">
        <p className="text-gray-500">Loading editor...</p>
      </div>
    );
  }

  return (
    <Editor
      ref={editorRef}
      initialValue={aiOutput || initialValue}
      initialEditType="wysiwyg"
      height="600px"
      useCommandShortcut
      placeholder="Type here or generate content using the form."
      onChange={onChange}
    />
  );
}

