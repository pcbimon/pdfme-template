"use server";

import fs from "node:fs/promises";
import type { Template } from "@pdfme/common";
import { TEMPLATE_PATH } from "./template-path";

function assertTemplateShape(t: any) {
  if (!t || typeof t !== "object") throw new Error("Invalid template: not an object");
  if (!t.basePdf) throw new Error("Invalid template: missing basePdf");
  if (!Array.isArray(t.schemas)) throw new Error("Invalid template: schemas must be an array");
}

export async function saveTemplateAction(template: Template) {
  assertTemplateShape(template);
  await fs.mkdir("templates", { recursive: true });
  await fs.writeFile(TEMPLATE_PATH, JSON.stringify(template, null, 2), "utf8");
  return { ok: true as const };
}