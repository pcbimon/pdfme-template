"use server";

import { generate } from "@pdfme/generator";
import { text, image, barcodes } from "@pdfme/schemas";
import type { Template } from "@pdfme/common";
import { loadTemplateAction } from "./load-template.action";

type Inputs = Record<string, unknown>[];

function toBase64(u8: Uint8Array) {
  // Node runtime
  return Buffer.from(u8).toString("base64");
}

export async function generatePdfAction(inputs: Inputs) {
  const template: Template = await loadTemplateAction();

  const pdfU8 = await generate({
    template,
    inputs,
    plugins: {
      text,
      image,
      qrcode: barcodes.qrcode
    }
  });

  return {
    base64: toBase64(pdfU8),
    filename: "out.pdf"
  };
}