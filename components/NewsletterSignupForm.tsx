import { FormEvent, useState } from "react";

type Props = {
  source: "footer" | "newsletter-page";
  compact?: boolean;
};

export default function NewsletterSignupForm({ source, compact = false }: Props) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");

    const response = await fetch("/api/newsletter/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
    });

    if (!response.ok) {
      setState("error");
      return;
    }

    setState("success");
    setEmail("");
  }

  return (
    <form className={compact ? "footer-subscribe-form" : "newsletter-form"} onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="ایمیل شما"
        aria-label="ایمیل شما"
        required
      />
      <button type="submit" disabled={state === "loading"}>
        {state === "loading" ? "..." : compact ? "عضویت" : "عضویت در خبرنامه"}
      </button>
      {state === "success" ? <p className="newsletter-form-status">عضویت شما ثبت شد.</p> : null}
      {state === "error" ? <p className="newsletter-form-status error">ثبت عضویت انجام نشد.</p> : null}
    </form>
  );
}
