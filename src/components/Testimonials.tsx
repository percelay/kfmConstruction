import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">
          Reviews
        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16 max-w-2xl">
          What our clients say.
        </h2>

        <div className="flex flex-col items-center text-center">
          <div className="bg-surface border border-black/10 rounded-sm p-10 max-w-md w-full">
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={28}
                  className="fill-primary text-primary"
                />
              ))}
            </div>
            <p className="text-5xl font-black mb-2">5.0</p>
            <p className="text-text-muted text-sm mb-6">
              Based on 8 Google Reviews
            </p>
            <a
              href="https://www.google.com/search?sca_esv=484202b0491193e0&rlz=1C5CHFA_enUS969US969&sxsrf=ANbL-n66V6APOiu_dBbPtkxvKJsiT4TghQ:1774445973310&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOQdFk9wiFNG6Ic3z3TaNC9zFJxmtCLifukQpAbGuhJac2Kz2Q9IYlJOugDUnNyhK94wSNfmX_kpVrx6oGhM9zLliDeA-y98V62QI8fKfO0mL4WfAPkLTtJ19NB1GxF5Qn_LrmOw%3D&q=KFM+Construction,+Port+Orchard+WA+Reviews&sa=X&ved=2ahUKEwjU8aWvlruTAxX_wvACHaxcF3IQ0bkNegQINRAF&biw=1920&bih=929&dpr=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-sm text-sm uppercase tracking-widest transition-colors duration-200 hover:bg-black hover:text-white"
            >
              Read Our Reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
