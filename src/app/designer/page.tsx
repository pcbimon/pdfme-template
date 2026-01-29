import { loadTemplateAction } from "@/modules/pdfme/actions/load-template.action";
import { DesignerClient } from "@/components/pdfme/DesignerClient";

export default async function DesignerPage() {
  const template = await loadTemplateAction();
  return (
    <main className="min-h-screen">
      <DesignerClient initialTemplate={template} />
    </main>
  );
}