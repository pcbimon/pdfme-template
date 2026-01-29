"use client";

import { useMemo, useState, useTransition } from "react";
import { generatePdfAction } from "@/modules/pdfme/actions/generate-pdf.action";

function downloadBase64Pdf(base64: string, filename: string) {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
  const blob = new Blob([new Uint8Array(byteNumbers)], { type: "application/pdf" });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function PdfPage() {
  const [fullName, setFullName] = useState("CATs - iNT Mahidol");
  const [qr, setQr] = useState("https://pdfme.com/");
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const previewUrl = useMemo(() => {
    if (!pdfBase64) return null;
    return `data:application/pdf;base64,${pdfBase64}`;
  }, [pdfBase64]);

  const onGenerate = () => {
    startTransition(async () => {
      const res = await generatePdfAction([{ fullName, qr }]);
      setPdfBase64(res.base64);
    });
  };

  return (
    <main className="mx-auto max-w-4xl p-6 space-y-4">
      <h1 className="text-xl font-semibold">Generate PDF</h1>

      <div className="grid gap-3 rounded-lg border p-4">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">fullName</span>
          <input
            className="rounded-md border px-3 py-2"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </label>

        <label className="grid gap-1">
          <span className="text-sm text-gray-600">qr</span>
          <input
            className="rounded-md border px-3 py-2"
            value={qr}
            onChange={(e) => setQr(e.target.value)}
          />
        </label>

        <div className="flex gap-2">
          <button
            className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
            onClick={onGenerate}
            disabled={isPending}
          >
            {isPending ? "Generating..." : "Generate"}
          </button>

          {pdfBase64 && (
            <button
              className="rounded-md border px-4 py-2"
              onClick={() => downloadBase64Pdf(pdfBase64, "out.pdf")}
            >
              Download
            </button>
          )}
        </div>
      </div>

      {previewUrl && (
        <div className="rounded-lg border overflow-hidden">
          <iframe title="pdf-preview" src={previewUrl} className="h-[70vh] w-full" />
        </div>
      )}
    </main>
  );
}