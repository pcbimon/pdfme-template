import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8 space-y-4">
      <h1 className="text-2xl font-semibold">pdfme + Next.js Starter</h1>
      <div className="flex gap-3">
        <Link className="rounded-md bg-black px-4 py-2 text-white" href="/designer">
          Open Designer
        </Link>
        <Link className="rounded-md border px-4 py-2" href="/pdf">
          Generate PDF
        </Link>
      </div>

      <p className="text-sm text-gray-600">
        Template ถูกบันทึกที่ <code>templates/template.json</code> และ schema ที่สกัดถูกบันทึกที่{" "}
        <code>templates/inputs.schema.json</code>
      </p>
    </main>
  );
}