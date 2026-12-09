"use client";
import { useRef, useEffect } from "react";

export default function RichTextEditor({
  id,
  value,
  onChange,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || "";
    }
  }, [value]);

  const exec = (command: string) => {
    document.execCommand(command, false);
    ref.current?.focus();
    if (ref.current) onChange(ref.current.innerHTML);
  };

  return (
    <div id={id} className="rounded border border-neutral-300 bg-white">
      <div className="flex gap-1 border-b border-neutral-300 bg-neutral-50 p-1">
        <button
          type="button"
          className="w-8 rounded px-2 py-1 text-sm font-bold hover:bg-neutral-200"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("bold")}
        >
          B
        </button>
        <button
          type="button"
          className="w-8 rounded px-2 py-1 text-sm italic hover:bg-neutral-200"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("italic")}
        >
          I
        </button>
        <button
          type="button"
          className="w-8 rounded px-2 py-1 text-sm underline hover:bg-neutral-200"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("underline")}
        >
          U
        </button>
        <button
          type="button"
          className="rounded px-2 py-1 text-sm hover:bg-neutral-200"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("insertUnorderedList")}
        >
          • List
        </button>
      </div>
      <div
        ref={ref}
        contentEditable
        className="min-h-[100px] p-2 text-sm focus:outline-none"
        onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
      />
    </div>
  );
}