import { GreetingShowcase } from "@/components/greeting-showcase";

const pillars = [
  {
    title: "دفء اللقاء",
    description:
      "كل تحية تحمل قصة، وكل كلمة تُعيدنا لذكريات الألفة والمجالس العامرة.",
  },
  {
    title: "نبض المدينة",
    description:
      "من الخليج إلى المحيط، تختلف اللهجات لكن الشعور واحد: الترحاب بصفاء القلب.",
  },
  {
    title: "إيقاع الهوية",
    description:
      "نحتفي بالموروث عبر لغة موسيقية تمتد من القصيد إلى المحادثات اليومية.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-16 px-6 py-16 sm:px-8 md:px-12 lg:px-16">
      <header className="glass-card relative overflow-hidden rounded-3xl px-8 py-12 shadow-md">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ffecd2]/70 via-[#fcb69f]/60 to-[#fef6e4]/40" />
        <div className="relative space-y-6">
          <span className="inline-flex items-center rounded-full bg-foreground/10 px-4 py-1 text-xs font-semibold text-foreground/75">
            لحظة ترحيب من القلب
          </span>
          <div className="space-y-4 text-balance">
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
              هلا! مساحة تفاعلية تعيد تعريف التحية العربية
            </h1>
            <p className="text-lg text-foreground/80 sm:text-xl">
              صمّمنا هذه التجربة لتكون بوابتك إلى روح الضيافة العربية. استلهم
              التحية الأنسب، وانطلق ببساطة صوب حوار مليء بالود والاحترام.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/70">
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/10 px-4 py-2 font-medium">
              <span className="text-lg">✨</span>
              لحظات البداية تصنع الانطباع
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 font-medium">
              <span className="text-lg">🌍</span>
              ترحيب يحاكي ثقافتك
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 font-medium">
              <span className="text-lg">🎶</span>
              لغات ولهجات منسابة
            </span>
          </div>
        </div>
      </header>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="glass-card col-span-1 flex flex-col justify-between rounded-3xl p-8 shadow-md sm:col-span-2 md:col-span-1">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">
              لماذا نقول هلا؟
            </h2>
            <p className="text-sm text-foreground/75">
              لأن الكلمة القصيرة قادرة على رسم ملامح اللقاء. بين حرف الهاء
              المغمور بالحنين، ولام الألفة التي تختم الجملة بطمأنينة؛ تمتلك
              التحية العربية قدرة على كسر الجمود وتهيئة القلب لسماع الآخر.
            </p>
          </div>
          <div className="mt-8 space-y-3">
            <h3 className="text-sm font-semibold text-foreground/80">
              فلسفة الترحيب
            </h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>• إشراق البداية يفتح باب الحوار الصادق.</li>
              <li>• دفء الكلمة يعكس سخاء المضيف وكرمه.</li>
              <li>• اختيار التحية الملائمة يحترم سياق اللقاء.</li>
            </ul>
          </div>
        </div>
        <div className="glass-card flex flex-col gap-4 rounded-3xl p-8 shadow-md">
          <h2 className="text-2xl font-semibold text-foreground">
            ثوابتنا الثلاثة
          </h2>
          <div className="space-y-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-foreground/5 px-5 py-4"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm text-foreground/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GreetingShowcase />

      <section className="glass-card rounded-3xl p-10 shadow-lg">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-foreground">
              اصنع دعوتك الخاصة
            </h2>
            <p className="text-sm text-foreground/75">
              جرّب أن تبدأ رسالتك أو لقاءك بعبارة مستوحاة من زوايا مختلفة:
              الترحيب العائلي، لقاءات العمل، أو لحظات الاحتفال. ماذا ستختار
              لتقول اليوم؟
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-foreground/70">
              <span className="rounded-full bg-foreground/10 px-4 py-2">
                جلسة قهوة مسائية
              </span>
              <span className="rounded-full border border-foreground/20 px-4 py-2">
                رسالة رسمية راقية
              </span>
              <span className="rounded-full border border-foreground/20 px-4 py-2">
                دعوة إلى احتفال
              </span>
            </div>
          </div>
          <aside className="rounded-3xl border border-dashed border-foreground/20 p-6">
            <p className="text-sm font-semibold text-foreground">
              كلمة اليوم
            </p>
            <p className="mt-3 text-3xl font-bold text-foreground">
              يا بعد روحي
            </p>
            <p className="mt-2 text-sm text-foreground/70">
              تستخدم هذه العبارة في الخليج للدلالة على شدة القرب والمودّة.
              تحمل حالة وُدّ متدفّقة تجعل الضيف يشعر بأنه جزء أصيل من البيت.
            </p>
            <p className="mt-4 text-xs text-foreground/60" dir="ltr">
              ya ba‘d rūḥī — “you are dearer than my soul”
            </p>
          </aside>
        </div>
      </section>

      <footer className="pb-8 text-center text-xs text-foreground/50">
        <p>© {new Date().getFullYear()} مساحة هلا. نؤمن بأن الترحيب فنٌ يستحق الاحتفاء.</p>
        <p className="mt-1" dir="ltr">
          Built with care using Next.js & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}
