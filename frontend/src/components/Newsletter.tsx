import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Section } from "./Section";
import { Button } from "./Button";
import { subscribeNewsletter } from "../lib/api";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await subscribeNewsletter(email);
      setStatus("done");
      setMessage(res.alreadySubscribed ? "You're already on the list." : "You're in — welcome aboard.");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <Section className="pb-28">
      <div className="rounded-3xl border border-[var(--color-border)] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.14),transparent_60%)] px-6 py-14 md:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Stop paying for tool calls you don't need</h2>
        <p className="mt-4 text-[var(--color-text-dim)] max-w-lg mx-auto">
          Get release notes and probe-training tips in your inbox, or just star the repo — both help.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          {status === "done" ? (
            <div className="flex items-center gap-2 text-[var(--color-good)] text-sm">
              <CheckCircle2 size={16} /> {message}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] px-4 py-2.5 text-sm focus-ring outline-none placeholder:text-[var(--color-text-dim)]"
              />
              <Button type="submit" disabled={status === "loading"} icon={status === "loading" ? <Loader2 size={15} className="animate-spin" /> : <Mail size={15} />}>
                Subscribe
              </Button>
            </form>
          )}
          {status === "error" && <p className="text-sm text-[var(--color-warn)]">{message}</p>}

          <Button as="a" href="https://github.com/tanishqtayade/toolgate" variant="secondary" icon={<GithubIcon size={16} />}>
            Star on GitHub
          </Button>
        </div>
      </div>
    </Section>
  );
}
