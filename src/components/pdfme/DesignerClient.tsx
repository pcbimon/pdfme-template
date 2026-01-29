"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Template } from "@pdfme/common";
import { Designer } from "@pdfme/ui";
import { text, image, barcodes } from "@pdfme/schemas";

import { saveTemplateAction } from "@/modules/pdfme/actions/save-template.action";
import { extractInputSchemaAction } from "@/modules/pdfme/actions/extract-input-schema.action";

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function DesignerClient({ initialTemplate }: { initialTemplate: Template }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const designerRef = useRef<Designer | null>(null);

  const [template, setTemplate] = useState<Template>(initialTemplate);
  const [isPending, startTransition] = useTransition();

  const plugins = useMemo(
    () => ({
      text,
      image,
      qrcode: barcodes.qrcode
    }),
    []
  );

  useEffect(() => {
    if (!containerRef.current) return;

    // reset
    designerRef.current?.destroy?.();
    designerRef.current = new Designer({
      domContainer: containerRef.current,
      template,
      plugins,
      options: { zoomLevel: 1 }
    });

    designerRef.current.onChangeTemplate((t) => setTemplate(t));

    return () => {
      designerRef.current?.destroy?.();
      designerRef.current = null;
    };
  }, [template, plugins]);

  const onSave = () => {
    startTransition(async () => {
      const t = designerRef.current?.getTemplate?.() ?? template;
      await saveTemplateAction(t);
      alert("Saved templates/template.json");
    });
  };

  const onExport = () => {
    const t = designerRef.current?.getTemplate?.() ?? template;
    downloadJson("template.json", t);
  };

  const onExtractSchema = () => {
    startTransition(async () => {
      await extractInputSchemaAction();
      alert("Wrote templates/inputs.schema.json");
    });
  };

  return (
    <div className="h-[calc(100vh-64px)]">
      <div className="flex items-center gap-2 border-b p-3">
        <button
          className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          onClick={onSave}
          disabled={isPending}
        >
          Save (server)
        </button>

        <button
          className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50"
          onClick={onExport}
        >
          Export template.json
        </button>

        <button
          className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
          onClick={onExtractSchema}
          disabled={isPending}
        >
          Extract input schema
        </button>

        <div className="ml-auto text-xs text-gray-500">
          {isPending ? "Working..." : "Ready"}
        </div>
      </div>

      <div ref={containerRef} className="h-full" />
    </div>
  );
}