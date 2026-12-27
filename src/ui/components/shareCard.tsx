"use client";

/**
 * "Save as an image": draws one card in the browser and lets the visitor save
 * it or hand it to their phone's own share sheet.
 *
 * This component is never given the result token, the answers or the scores, so
 * none of them can end up in the picture, its file name or the link that goes
 * with it. The link is the person's public page.
 *
 * The finished picture is shown as a real <img>: on a phone a long press on it
 * offers "save", which still works in browsers that refuse both file sharing
 * and downloads.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@core/types";
import { t, type MessageKey } from "@core/i18n/index";
import { shareCardFileName, type ShareCardContent } from "@core/sharing/shareCard";
import { SHARE_CARD_SIZE, drawShareCard, type ShareCardFormat, type ShareCardTone } from "../share/drawShareCard.js";
import { Button, Cluster, Heading, Stack, Text } from "./primitives.js";

type Style = "portrait" | "words";
type Feedback = "" | "share.feedback.copied" | "share.feedback.copy_failed" | "share.feedback.share_failed" | "share.card.saved";

interface Picture {
  url: string;
  file: File;
}

/** A slow font or portrait must not keep the picture from appearing: go on without it. */
const within = <T,>(ms: number, work: Promise<T>): Promise<T | undefined> =>
  Promise.race([work, new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), ms))]);

function loadImage(url: string): Promise<HTMLImageElement | undefined> {
  return new Promise((resolve) => {
    const img = new Image();
    // The page address holds the result token; do not send it along as a referrer.
    img.referrerPolicy = "no-referrer";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(undefined);
    img.src = url;
  });
}

function Choice<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (next: T) => void;
}) {
  return (
    <fieldset className="tgi-card-choice">
      <legend>{legend}</legend>
      <div className="tgi-card-choice__row">
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ShareCardButton({
  locale,
  content,
  profileUrl,
  siteHost,
}: {
  locale: Locale;
  content: ShareCardContent;
  /** The person's public page. Never a result link. */
  profileUrl: string;
  siteHost: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<ShareCardFormat>("post");
  const [tone, setTone] = useState<ShareCardTone>("light");
  const [style, setStyle] = useState<Style>(content.portrait ? "portrait" : "words");
  const [showMatch, setShowMatch] = useState(true);
  const [picture, setPicture] = useState<Picture | undefined>();
  const [failed, setFailed] = useState(false);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>("");

  // Drawn ahead of the tap: a phone only opens its share sheet while it still
  // counts the tap as fresh, which leaves no time to draw afterwards.
  useEffect(() => {
    if (!open) return;
    let stale = false;
    let url: string | undefined;
    setPicture(undefined);
    setFailed(false);
    void (async () => {
      const css = getComputedStyle(document.documentElement);
      const fonts = {
        display: css.getPropertyValue("--tgi-font-display").trim() || "serif",
        sans: css.getPropertyValue("--tgi-font-sans").trim() || "sans-serif",
      };
      const words = `${content.name} ${content.line} ${content.heading} ${content.meta}`;
      const [portrait] = await Promise.all([
        style === "portrait" && content.portrait ? within(6000, loadImage(content.portrait.url)) : undefined,
        // The Korean face arrives in pieces; ask for the ones this card needs.
        document.fonts ? within(3000, document.fonts.load(`400 48px ${fonts.display}`, words).catch(() => [])) : undefined,
      ]);
      const { width, height } = SHARE_CARD_SIZE[format];
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      drawShareCard(ctx, content, { format, tone, showMatch, fonts, siteHost, ...(portrait ? { portrait } : {}) });
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("no picture");
      if (stale) return;
      const file = new File([blob], shareCardFileName(format), { type: "image/png" });
      url = URL.createObjectURL(blob);
      setCanShareFiles(typeof navigator.share === "function" && navigator.canShare?.({ files: [file] }) === true);
      setPicture({ url, file });
    })().catch(() => {
      if (!stale) setFailed(true);
    });
    return () => {
      stale = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [open, format, tone, style, showMatch, content, siteHost]);

  async function share() {
    if (!picture) return;
    try {
      await navigator.share({ files: [picture.file], url: profileUrl, title: "The Great Inside" });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setFeedback("share.feedback.share_failed");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setFeedback("share.feedback.copied");
    } catch {
      setFeedback("share.feedback.copy_failed");
    }
  }

  const text = (key: MessageKey, vars?: Record<string, string>) => t(locale, key, vars);
  const alt = [content.heading, content.name, content.line, showMatch ? content.match : ""].filter(Boolean).join(". ");
  const { width, height } = SHARE_CARD_SIZE[format];

  return (
    <>
      <Button
        variant="secondary"
        className="tgi-card-open"
        onClick={() => {
          setFeedback("");
          setOpen(true);
          // Safari does not focus a button when it is pressed, so closing would
          // have nowhere to return to.
          (dialog.current?.previousElementSibling as HTMLElement | null | undefined)?.focus();
          dialog.current?.showModal();
        }}
      >
        {text("share.card.open")}
      </Button>
      <dialog ref={dialog} className="tgi-card-dialog" aria-labelledby={`${id}-title`} onClose={() => setOpen(false)}>
        {open ? (
          <div className="tgi-card-dialog__body">
            <div className="tgi-card-dialog__preview" aria-busy={!picture && !failed}>
              {picture ? (
                // eslint-disable-next-line @next/next/no-img-element -- drawn here, in this browser
                <img src={picture.url} alt={alt} width={width} height={height} />
              ) : (
                <Text tone="muted">{text(failed ? "share.card.failed" : "share.card.drawing")}</Text>
              )}
            </div>
            <Stack gap={4}>
              <Heading level={2} visualLevel={3} id={`${id}-title`}>
                {text("share.card.title")}
              </Heading>
              <Choice
                legend={text("share.card.size")}
                name={`${id}-format`}
                value={format}
                onChange={setFormat}
                options={[
                  { id: "post", label: text("share.card.size.post") },
                  { id: "story", label: text("share.card.size.story") },
                ]}
              />
              <Choice
                legend={text("share.card.colour")}
                name={`${id}-tone`}
                value={tone}
                onChange={setTone}
                options={[
                  { id: "light", label: text("share.card.colour.light") },
                  { id: "violet", label: text("share.card.colour.violet") },
                ]}
              />
              {content.portrait ? (
                <Choice
                  legend={text("share.card.style")}
                  name={`${id}-style`}
                  value={style}
                  onChange={setStyle}
                  options={[
                    { id: "portrait", label: text("share.card.style.portrait") },
                    { id: "words", label: text("share.card.style.words") },
                  ]}
                />
              ) : null}
              <label className="tgi-card-check">
                <input type="checkbox" checked={showMatch} onChange={(e) => setShowMatch(e.target.checked)} />
                {text("share.card.show_match")}
              </label>
              <Text tone="secondary">{text("share.card.privacy", { person: content.name })}</Text>
              <Cluster gap={3}>
                {canShareFiles && picture ? <Button className="tgi-card-keep" onClick={share}>{text("share.card.share")}</Button> : null}
                {picture ? (
                  <a
                    className={`tgi-card-keep tgi-button tgi-button--${canShareFiles ? "secondary" : "primary"}`}
                    href={picture.url}
                    download={picture.file.name}
                    onClick={() => setFeedback("share.card.saved")}
                  >
                    {text("share.card.save")}
                  </a>
                ) : null}
                <Button variant="quiet" onClick={copyLink}>
                  {text("share.card.copy_link")}
                </Button>
                <Button variant="quiet" onClick={() => dialog.current?.close()}>
                  {text("share.card.close")}
                </Button>
              </Cluster>
              <p aria-live="polite" className="tgi-share__feedback tgi-text--muted">
                {feedback ? text(feedback) : ""}
              </p>
            </Stack>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
