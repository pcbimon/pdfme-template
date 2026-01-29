"use server";

import fs from "node:fs/promises";
import type { Template } from "@pdfme/common";
import { TEMPLATE_PATH } from "./template-path";

export async function loadTemplateAction(): Promise<Template> {
  const raw = await fs.readFile(TEMPLATE_PATH, "utf8");
  return JSON.parse(raw) as Template;
}