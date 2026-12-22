import { quickAnswers } from "@/data/agency";

/**
 * Short, answer-first Q&A. Written so search engines and AI assistants can
 * quote a complete answer in one or two sentences.
 */
export function QuickAnswers() {
  return (
    <section className="py-14 md:py-16 border-y border-border bg-secondary/40" aria-labelledby="quick-answers">
      <div className="container-custom">
        <h2 id="quick-answers" className="label-mono">
          <span className="text-accent">In short</span> / Quick answers
        </h2>
        <dl className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-7">
          {quickAnswers.map((qa) => (
            <div key={qa.question}>
              <dt className="font-display text-lg font-bold">{qa.question}</dt>
              <dd className="mt-1.5 text-[15px] text-muted-foreground leading-relaxed">{qa.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
