import { useEffect, useRef, type ReactNode } from "react";

type PhoneMessage = {
  type?: string;
  deltaY?: number;
  deltaX?: number;
};

const CONTENT_SCALE = 2 / 3;

export function PhoneFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}): ReactNode {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const release = () => {
      frameRef.current?.contentWindow?.postMessage(
        { type: "phone-pointerup" },
        window.location.origin,
      );
    };
    const onMessage = (event: MessageEvent<PhoneMessage>) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type !== "phone-wheel") return;
      const deltaY = event.data.deltaY;
      if (typeof deltaY !== "number") return;
      window.scrollBy(0, deltaY);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[calc(400px*2/3)]">
      <div className="rounded-[1.85rem] border border-black/70 bg-[#1a1a1a] p-2 shadow-[0_22px_40px_-28px_rgba(0,0,0,0.65)] sm:p-2.5 dark:border-white/15 dark:bg-[#262626]">
        <div className="mb-1.5 flex justify-center pt-0.5" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-white/15" />
        </div>
        <div className="relative aspect-[390/844] overflow-hidden rounded-[1.35rem] bg-[#2b3a2e] ring-1 ring-white/10">
          <iframe
            ref={frameRef}
            className="absolute top-0 left-0 origin-top-left border-0"
            style={{
              width: `${100 / CONTENT_SCALE}%`,
              height: `${100 / CONTENT_SCALE}%`,
              transform: `scale(${CONTENT_SCALE})`,
            }}
            src={src}
            title={title}
          />
        </div>
      </div>
    </div>
  );
}
