"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const EMAIL = "francsun@yeah.net";
const EASE = [0.22, 1, 0.36, 1] as const;
const COPIED_MS = 1600;

async function copyEmail(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(EMAIL);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    ta.setAttribute("readonly", "");
    ta.style.cssText =
      "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;";
    document.body.appendChild(ta);
    const previous = document.activeElement;
    ta.select();
    ta.setSelectionRange(0, EMAIL.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    if (previous instanceof HTMLElement) previous.focus();
    return ok;
  }
}

export function ContactButton(): ReactNode {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const hoveringRef = useRef(false);
  const pressingRef = useRef(false);
  const copiedRef = useRef(false);
  const copiedTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const closeIfIdle = (): void => {
    if (hoveringRef.current || pressingRef.current || copiedRef.current) return;
    setOpen(false);
  };

  const handleCopy = async (): Promise<void> => {
    copiedRef.current = true;
    setOpen(true);
    setCopied(true);
    window.clearTimeout(copiedTimerRef.current);

    const ok = await copyEmail();
    if (!ok) {
      copiedRef.current = false;
      setCopied(false);
      closeIfIdle();
      return;
    }

    copiedTimerRef.current = window.setTimeout(() => {
      copiedRef.current = false;
      setCopied(false);
      closeIfIdle();
    }, COPIED_MS);
  };

  return (
    <motion.button
      type="button"
      layout
      onClick={handleCopy}
      onPointerDown={() => {
        pressingRef.current = true;
        setOpen(true);
      }}
      onPointerUp={() => {
        requestAnimationFrame(() => {
          pressingRef.current = false;
        });
      }}
      onPointerCancel={() => {
        pressingRef.current = false;
        closeIfIdle();
      }}
      onPointerEnter={() => {
        hoveringRef.current = true;
        setOpen(true);
      }}
      onPointerLeave={() => {
        hoveringRef.current = false;
        closeIfIdle();
      }}
      onFocus={() => setOpen(true)}
      onBlur={() => closeIfIdle()}
      aria-label={
        copied ? "Email copied" : open ? `Copy ${EMAIL}` : "Show email"
      }
      transition={{ layout: { duration: 0.55, ease: EASE } }}
      style={{ borderRadius: 12 }}
      className="focus-ring relative inline-flex h-11 cursor-pointer items-center justify-center bg-foreground px-5 text-sm font-medium text-background"
    >
      <motion.span
        layout="position"
        className="relative inline-flex items-center"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {open || copied ? (
            <motion.span
              key="email"
              layout="position"
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
                <AnimatePresence initial={false} mode="wait">
                  {copied ? (
                    <motion.span
                      key="check"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="inline-flex"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="inline-flex"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="tabular-nums">{EMAIL}</span>
            </motion.span>
          ) : (
            <motion.span
              key="contact"
              layout="position"
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Contact</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
