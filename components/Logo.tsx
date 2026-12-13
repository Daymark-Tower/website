import Image from "next/image";

/**
 * Controller-and-tower mark with the "DAYMARK TOWER / GAMES" wordmark (layout from the
 * Gemini lockup in design/gemini/h04-logo-wordmark.png, set in HTML so the text stays sharp).
 * `onDark` always uses the cream mark and white text, e.g. in the footer.
 */
export default function Logo({ onDark = false, priority = false }: { onDark?: boolean; priority?: boolean }) {
  const ink = onDark ? "#ffffff" : "var(--fg)";
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      {onDark ? (
        <Image src="/brand/mark-light.png" alt="" width={50} height={38} className="w-[40px] sm:w-[50px] h-auto" priority={priority} />
      ) : (
        <>
          <Image src="/brand/mark.png" alt="" width={50} height={38} className="day-only w-[40px] sm:w-[50px] h-auto" priority={priority} />
          <Image src="/brand/mark-light.png" alt="" width={50} height={38} className="night-only w-[40px] sm:w-[50px] h-auto" />
        </>
      )}
      <span className="flex flex-col leading-none">
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(0.92rem, 4vw, 1.08rem)", letterSpacing: "-0.01em", whiteSpace: "nowrap", textTransform: "uppercase", color: ink }}>
          Daymark Tower
        </span>
        <span style={{ fontWeight: 800, fontSize: "0.62rem", letterSpacing: "0.42em", textTransform: "uppercase", color: onDark ? "#ff8d72" : "var(--brand)", marginTop: 4 }}>
          Games
        </span>
      </span>
    </span>
  );
}
