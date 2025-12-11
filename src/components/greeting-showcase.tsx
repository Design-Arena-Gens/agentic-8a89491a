"use client";

import { useMemo, useState } from "react";

type GreetingTone = "warm" | "formal" | "festive" | "friendly";

type Greeting = {
  phrase: string;
  transliteration: string;
  description: string;
  quote: string;
  tones: GreetingTone[];
  gradient: string;
};

const GREETINGS: Greeting[] = [
  {
    phrase: "هلا بك",
    transliteration: "Hala bik",
    description: "تحية الانطلاقة لكل لقاء حميمي ومليء بالابتسامات.",
    quote: "يبدأ الكلام بابتسامة، وتكتمل الابتسامة مع كلمة هلا.",
    tones: ["warm", "friendly"],
    gradient: "from-amber-400 via-rose-300 to-rose-500",
  },
  {
    phrase: "مرحبا ألف",
    transliteration: "Marhaban alf",
    description: "تحية عربية أصيلة تعكس حسن الضيافة وكرم الترحيب.",
    quote: "لكل ضيف مكان في القلوب قبل البيوت.",
    tones: ["formal", "warm"],
    gradient: "from-orange-400 via-fuchsia-400 to-purple-500",
  },
  {
    phrase: "سعدت بلقائك",
    transliteration: "Sa‘idtu biliqa’ik",
    description: "تعبر عن التقدير وتقدّم شعورًا بالاحترام المتبادل.",
    quote: "اللقاء الطيب يترك أثرًا لا يُنسى.",
    tones: ["formal"],
    gradient: "from-emerald-400 via-teal-300 to-sky-400",
  },
  {
    phrase: "نوّرت المكان",
    transliteration: "Nawwart al-makan",
    description: "عبارة احتفالية تُقال حين يحل الضيف الغالي.",
    quote: "الأنوار تتبع حضورك وتزداد بهاءً.",
    tones: ["festive", "friendly"],
    gradient: "from-yellow-400 via-lime-300 to-emerald-400",
  },
  {
    phrase: "يا مرحومك الله",
    transliteration: "Ya marhūmak Allah",
    description: "تحية بدوية قديمة، تحمل الدعاء بالرحمة والطمأنينة.",
    quote: "من دعا لك بالرحمة فتح لك أبواب الطمأنينة.",
    tones: ["warm", "festive"],
    gradient: "from-amber-500 via-amber-300 to-rose-400",
  },
];

const MOODS: { id: GreetingTone | "all"; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "warm", label: "دافئة" },
  { id: "friendly", label: "ودودة" },
  { id: "formal", label: "رسميّة" },
  { id: "festive", label: "احتفالية" },
];

export function GreetingShowcase() {
  const [selectedMood, setSelectedMood] = useState<GreetingTone | "all">("all");

  const visibleGreetings = useMemo(() => {
    if (selectedMood === "all") {
      return GREETINGS;
    }

    return GREETINGS.filter((greeting) => greeting.tones.includes(selectedMood));
  }, [selectedMood]);

  return (
    <section className="w-full space-y-8">
      <div className="glass-card rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-foreground/90">
          اختر مزاج الترحيب
        </h2>
        <p className="mt-2 text-sm text-foreground/70">
          بعفوية أو بوقار، التحية العربية تتكيّف مع الموقف. استكشف التفاؤل،
          الدفء، والرقي بكبسة واحدة.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {MOODS.map((mood) => {
            const isActive = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => setSelectedMood(mood.id)}
                className={`rounded-full px-4 py-2 text-sm transition-all ${
                  isActive
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-foreground/10 text-foreground/80 hover:bg-foreground/20"
                }`}
              >
                {mood.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleGreetings.map((greeting) => (
          <article
            key={greeting.phrase}
            className="relative overflow-hidden rounded-3xl pb-24 pt-6"
          >
            <div
              aria-hidden
              className={`absolute inset-0 bg-gradient-to-br ${greeting.gradient} opacity-75`}
            />
            <div className="absolute inset-0 bg-black/15 mix-blend-multiply" />
            <div className="relative flex h-full flex-col justify-between space-y-4 px-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  ترحيب
                </span>
                <h3 className="text-3xl font-bold text-white">{greeting.phrase}</h3>
                <p className="text-sm text-white/75">
                  {greeting.transliteration}
                </p>
                <p className="text-sm leading-relaxed text-white/90">
                  {greeting.description}
                </p>
              </div>
              <blockquote className="text-sm italic text-white/90">
                “{greeting.quote}”
              </blockquote>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
