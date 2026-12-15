import { useMemo, useState, type FormEvent } from "react";
import { formatReviewDate, seedReviews, type Review } from "@/data/content";
import { cn } from "@/utils/cn";
import { StarIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SplitText } from "./Motion";

const MAX_REVIEW = 500;

const fieldLabel =
  "font-mono-tech block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/55";
const fieldBase =
  "mt-2 w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink/25 transition-colors focus:border-ink/30 focus:outline-none";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${value} out of 5 stars`}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon
          key={n}
          className={cn("h-4 w-4", n <= value ? "text-amber-400" : "text-black/10")}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const isNew = review.id.startsWith("local-");
  return (
    <article
      className={cn(
        "flex h-full w-[300px] shrink-0 flex-col rounded-2xl border border-black/[0.05] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:w-[360px] sm:p-6",
        isNew && "review-new",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h4 className="font-display truncate text-sm font-bold tracking-tight sm:text-[15px]">
            {review.name}
          </h4>
          <p className="font-mono-tech mt-1 text-[10px] text-ink/40">
            {formatReviewDate(review.date)}
          </p>
        </div>
        <Stars value={review.rating} className="mt-0.5 shrink-0" />
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-ink/65 sm:text-sm">{review.text}</p>
    </article>
  );
}

function MarqueeRow({ reviews, direction }: { reviews: Review[]; direction: "left" | "right" }) {
  // Repeat short lists so one seamless half is always wider than the viewport.
  const half = reviews.length >= 4 ? reviews : [...reviews, ...reviews];

  return (
    <div className="reviews-marquee mask-fade-x relative w-full overflow-hidden py-2">
      <div
        className={cn(
          "reviews-track flex w-max",
          direction === "left" ? "animate-reviews-left" : "animate-reviews-right",
        )}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1 ? true : undefined}>
            {half.map((review, index) => (
              <ReviewCard key={`${copy}-${review.id}-${index}`} review={review} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(seedReviews);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [preview, setPreview] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const average = useMemo(() => {
    if (!reviews.length) return "0.0";
    return (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanText = text.trim();

    if (cleanName.length < 2) {
      setError("Please add your name so the review has a face to it.");
      setNotice("");
      return;
    }
    if (cleanText.length < 10) {
      setError("Please write at least 10 characters so your review is actually useful.");
      setNotice("");
      return;
    }

    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const review: Review = {
      id: `local-${Date.now()}`,
      name: cleanName.slice(0, 40),
      rating,
      text: cleanText.slice(0, MAX_REVIEW),
      date: iso,
    };

    setReviews((previous) => [review, ...previous]);
    setName("");
    setText("");
    setRating(5);
    setError("");
    setNotice(`Shukriya, ${review.name.split(" ")[0]}! Your review is now live on this page.`);
  };

  return (
    <section
      id="reviews"
      aria-label="Client reviews"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-12 sm:py-20"
    >
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
              Reviews
            </p>
            <SplitText
              segments={[{ text: "What clients" }, { text: "say.", className: "font-serif-it" }]}
              className="font-display mt-4 text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
              delay={60}
            />
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-base">
              Real words from real clients — {average} out of 5 stars from {reviews.length}{" "}
              {reviews.length === 1 ? "review" : "reviews"}. Every review shows up here the moment
              it is submitted.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 self-start sm:self-end">
            <span className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {average}
            </span>
            <div>
              <Stars value={5} />
              <p className="font-mono-tech mt-1 text-[10px] tracking-[0.12em] text-ink/45 uppercase">
                ({reviews.length}) {reviews.length === 1 ? "Review" : "Reviews"}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={90}>
        <div className="mt-8 space-y-1 sm:mt-10">
          <MarqueeRow reviews={reviews} direction="left" />
          <MarqueeRow reviews={reviews} direction="right" />
        </div>
      </Reveal>

      {/* review form */}
      <Reveal delay={120}>
        <div className="mt-10 rounded-3xl border border-black/[0.07] bg-white/70 p-5 backdrop-blur-sm sm:mt-12 sm:p-10">
          <h3 className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-[32px]">
            Share your <span className="font-serif-it">experience.</span>
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/55">
            Worked with Kashif Panhwer? Tell others how it went — your review goes live on this page
            right after you submit.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 sm:mt-7">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              <label className="block">
                <span className={fieldLabel}>Your name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={40}
                  placeholder="e.g. Ahmed Raza"
                  autoComplete="name"
                  className={fieldBase}
                />
              </label>

              <div>
                <span id="rating-label" className={fieldLabel}>
                  Your rating — tap the stars
                </span>
                <div
                  role="group"
                  aria-labelledby="rating-label"
                  className="mt-2 flex flex-wrap items-center gap-0.5"
                  onMouseLeave={() => setPreview(0)}
                >
                  {[1, 2, 3, 4, 5].map((n) => {
                    const lit = n <= (preview || rating);
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        onMouseEnter={() => setPreview(n)}
                        onFocus={() => setPreview(n)}
                        onBlur={() => setPreview(0)}
                        aria-label={`Rate ${n} ${n === 1 ? "star" : "stars"}`}
                        aria-pressed={rating === n}
                        className="cursor-pointer rounded-md p-1 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 active:scale-95"
                      >
                        <StarIcon
                          className={cn(
                            "h-7 w-7 transition-all duration-200 sm:h-8 sm:w-8",
                            lit ? "scale-105 text-amber-400" : "text-black/10",
                          )}
                        />
                      </button>
                    );
                  })}
                  <span className="font-mono-tech ml-2 text-xs font-semibold text-ink/55">
                    {preview || rating} / 5
                  </span>
                </div>
              </div>

              <label className="block sm:col-span-2">
                <span className="flex flex-wrap items-end justify-between gap-2">
                  <span className={fieldLabel}>Your review</span>
                  <span className="font-mono-tech text-[10px] text-ink/35">
                    {text.length}/{MAX_REVIEW}
                  </span>
                </span>
                <textarea
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  maxLength={MAX_REVIEW}
                  rows={4}
                  placeholder="e.g. Kashif built my shop website in four days — fast, clean work and quick replies on WhatsApp."
                  className={cn(fieldBase, "resize-y")}
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="mt-4 text-xs font-medium text-red-600">
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="mt-4 text-xs font-medium text-emerald-700">
                {notice}
              </p>
            )}

            <div className="mt-5 flex flex-col items-start gap-3">
              <button
                type="submit"
                className="shine cursor-pointer rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(236,78,57,0.9)] transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Submit review
              </button>
              <p className="font-mono-tech text-[10px] leading-relaxed text-ink/40">
                No account and no sign-up — your review simply appears above for this visit.
              </p>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
