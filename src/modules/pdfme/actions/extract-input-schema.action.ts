"use server";

import fs from "node:fs/promises";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import type { Template } from "@pdfme/common";
import { INPUT_SCHEMA_PATH } from "./template-path";
import { loadTemplateAction } from "./load-template.action";

function unique<T>(arr: T[]) {
  return Array.from(new Set(arr));
}

function buildZodFromTemplate(template: Template) {
  const all = template.schemas.flat() as any[];
  const names = unique(all.map((s) => s?.name).filter(Boolean));

  // รุ่นเริ่มต้น: ทุก field เป็น string (optional)
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const n of names) shape[n] = z.string().optional();

  return z.array(z.object(shape));
}

export async function extractInputSchemaAction() {
  const template = await loadTemplateAction();
  const zodSchema = buildZodFromTemplate(template);
  const jsonSchema = zodToJsonSchema(zodSchema, { name: "PdfmeInputs" });

  await fs.mkdir("templates", { recursive: true });
  await fs.writeFile(INPUT_SCHEMA_PATH, JSON.stringify(jsonSchema, null, 2), "utf8");

  return { ok: true as const, path: "templates/inputs.schema.json" };
}