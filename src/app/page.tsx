"use client";

import { useMemo, useState } from "react";

const moods = [
  {
    name: "Рассвет",
    message:
      "Пусть утро будет таким же нежным, как персиковый свет на горизонте.",
    gradient: "from-rose-200 via-amber-100 to-sky-200",
    accent: "bg-rose-500/60",
  },
  {
    name: "Полдень",
    message: "Наполни день идеями, которые искрятся ярче полуденного солнца.",
    gradient: "from-sky-200 via-cyan-100 to-emerald-200",
    accent: "bg-sky-500/60",
  },
  {
    name: "Сумерки",
    message:
      "Поймай баланс между мечтами и делами в мягком вечернем сиянии.",
    gradient: "from-indigo-200 via-violet-200 to-fuchsia-200",
    accent: "bg-violet-500/60",
  },
];

const curiosityPrompts = [
  "Какой лучик радости хочется подарить миру сегодня?",
  "Что сделает этот день по-настоящему твоим?",
  "Какая мелочь заставит улыбнуться прямо сейчас?",
  "Что нового хочется попробовать, даже если чуть-чуть страшно?",
  "Какой момент ты хочешь запомнить к вечеру?",
];

const compliments = [
  "Ты звучишь, как любимая песня в наушниках.",
  "С тобой кажется, будто мир переключился в режим яркости ×2.",
  "От твоей энергии самая скучная идея превращается в приключение.",
  "Даже случайные встречи с тобой похожи на carefully planned magic.",
  "Твоя улыбка официально признана мощнейшим лайфхаком дня.",
];

const formatTimePart = (value: number) => value.toString().padStart(2, "0");

export default function Home() {
  const [moodIndex, setMoodIndex] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);
  const [complimentIndex, setComplimentIndex] = useState(0);

  const now = useMemo(() => new Date(), []);
  const hours = formatTimePart(now.getHours());
  const minutes = formatTimePart(now.getMinutes());

  const greeting = useMemo(() => {
    const hour = now.getHours();
    if (hour < 6) return "Спокойной ночи — но если ты не спишь, то я с тобой!";
    if (hour < 11) return "Доброе утро! Сегодня мир подмигивает тебе первым.";
    if (hour < 17)
      return "Приветик! Прямо сейчас лучшее время, чтобы зажечь идею.";
    if (hour < 22)
      return "Тёплый вечерний привет! Самое время побаловать себя чем-то классным.";
    return "Поздний приветик — пусть ночь будет уютным пространством для мечтаний.";
  }, [now]);

  const handleShuffle = () => {
    setMoodIndex((index) => (index + 1) % moods.length);
    setPromptIndex((index) => (index + 1) % curiosityPrompts.length);
    setComplimentIndex((index) => (index + 1) % compliments.length);
  };

  const currentMood = moods[moodIndex];

  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-50">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${currentMood.gradient}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,16,16,0.2),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(16,16,16,0.25),transparent_40%)]" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-12 px-6 py-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-white/70">
              {currentMood.name}
            </span>
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
              Приветик!
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-lg font-medium text-white/90">
            <span className="text-sm uppercase tracking-widest text-white/60">
              Сейчас
            </span>
            <span className="font-mono text-2xl">
              {hours}
              <span className="mx-1 animate-pulse text-white/70">:</span>
              {minutes}
            </span>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[2fr,1.4fr]">
          <article className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/10 p-8 leading-relaxed text-lg text-white/90 backdrop-blur-md sm:text-xl">
            <p className="text-[22px] font-semibold leading-9 text-white">
              {greeting}
            </p>
            <p>{currentMood.message}</p>
            <p>{compliments[complimentIndex]}</p>
            <button
              type="button"
              onClick={handleShuffle}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-base font-medium tracking-wide text-white transition hover:border-white/60 hover:bg-white/20"
            >
              Подбросить ещё тепла
              <span className="text-lg">↻</span>
            </button>
          </article>

          <aside className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/10 p-6 text-white/80 backdrop-blur-md">
            <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-black/30 p-5 shadow-inner">
              <p className="text-sm uppercase tracking-[0.25em] text-white/60">
                Маленький фокус
              </p>
              <p className="text-xl font-semibold text-white">
                {curiosityPrompts[promptIndex]}
              </p>
            </div>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                <span className={`h-10 w-10 rounded-full ${currentMood.accent}`} />
                <div>
                  <p className="font-semibold text-white">Чек-лист нежности</p>
                  <p>Выбери то, что подарит ощущение заботы прямо сейчас.</p>
                </div>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                <span className="h-10 w-10 rounded-full bg-white/20" />
                <div>
                  <p className="font-semibold text-white">Микропаузa</p>
                  <p>Сделай глубокий вдох, почувствуй как плечи отпускают нагрузку.</p>
                </div>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                <span className="h-10 w-10 rounded-full bg-white/20" />
                <div>
                  <p className="font-semibold text-white">Блиц-радость</p>
                  <p>Напиши сообщение тому, с кем хочется улыбнуться вместе.</p>
                </div>
              </li>
            </ul>
          </aside>
        </section>
      </main>
    </div>
  );
}
