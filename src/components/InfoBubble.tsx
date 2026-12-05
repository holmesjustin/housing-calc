import { useEffect, useRef, useState } from "react";

export function InfoBubble({ tip }: { tip: string }) {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const lastPointer = useRef("mouse");

  // Touch: tap toggles the tip; tapping anywhere else dismisses it.
  useEffect(() => {
    if (!show) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setShow(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [show]);

  return (
    <span ref={ref} style={{ position: "relative", display: "inline-block", marginLeft: 4 }}
      onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setShow(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setShow(false); }}
      onClick={() => { if (lastPointer.current !== "mouse") setShow((v) => !v); }}>
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 16, height: 16, borderRadius: "50%", background: "#2a2a4a", color: "#666",
        fontSize: 9, fontWeight: 700, cursor: "help", userSelect: "none" }}>?</span>
      {show && (
        <div className="tip-pop" style={{ position: "absolute", bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)",
          background: "#2a2a4a", color: "#ccc", fontSize: 11, lineHeight: 1.4, padding: "8px 10px",
          borderRadius: 6, width: 220, zIndex: 10, border: "1px solid #3a3a5a",
          pointerEvents: "none", whiteSpace: "normal" }}>
          {tip}
          <div className="tip-arrow" style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
            width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent",
            borderTop: "5px solid #3a3a5a" }} />
        </div>
      )}
    </span>
  );
}

export function LabelWithTip({ label, tip }: { label: string; tip?: string }) {
  return (
    <span style={{ color: "#888", display: "inline-flex", alignItems: "center" }}>
      {label}
      {tip && <InfoBubble tip={tip} />}
    </span>
  );
}
