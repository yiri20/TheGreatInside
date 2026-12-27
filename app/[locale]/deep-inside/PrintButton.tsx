"use client";

import { Button } from "@ui/index";

/** Portraits further down load on scroll, so fetch them all before printing. */
async function printReport() {
  const images = [...document.querySelectorAll<HTMLImageElement>(".tgi-report img")];
  for (const img of images) img.loading = "eager";
  const loaded = Promise.all(images.map((img) => img.decode().catch(() => undefined)));
  await Promise.race([loaded, new Promise((resolve) => setTimeout(resolve, 5000))]);
  window.print();
}

/** Opens the browser's own print window. No file is made or sent anywhere. */
export function PrintButton({ label }: { label: string }) {
  return (
    <Button variant="secondary" className="tgi-report-print" onClick={() => void printReport()}>
      {label}
    </Button>
  );
}
