import { useId } from "react";
import { ArrowRight, Search } from "lucide-react";
import { APP_URL } from "@/lib/site";

const delay = (s: number) => ({ animationDelay: `${s}s` });

/** The hero question box: opens AskACOT with the question already asked. */
export default function AskForm({ placeholder }: { placeholder: string }) {
  const id = useId();
  return (
    <form
      action={`${APP_URL}/property-intelligence`}
      method="get"
      target="_blank"
      className="e-panel mt-8 flex w-full max-w-[520px] items-center gap-3 rounded-full bg-white/85 py-2 pr-2 pl-5 shadow-[0_18px_50px_rgba(26,26,46,0.12)] ring-1 ring-ink/5 backdrop-blur-xl will-change-[transform,opacity]"
      style={delay(0.62)}
    >
      <Search className="e-populate h-5 w-5 shrink-0 text-ink/70" style={delay(0.88)} aria-hidden />
      <label htmlFor={id} className="sr-only">
        Ask about Dubai property
      </label>
      <input
        id={id}
        name="q"
        required
        autoComplete="off"
        placeholder={placeholder}
        className="e-populate min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/55 sm:text-base"
        style={delay(0.88)}
      />
      <button
        type="submit"
        aria-label="Try AskACOT"
        className="e-populate grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brown text-white shadow-[0_4px_14px_rgba(139,95,73,0.35)] transition hover:bg-brown-dark active:scale-95"
        style={delay(0.94)}
      >
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  );
}
