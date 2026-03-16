"use client";

import { useState } from "react";
import Image from "next/image";

/* ─── Data ─────────────────────────────────────────────── */

type Personality =
  | "Bold Adventurer"
  | "Night Owl"
  | "Artisan Snob"
  | "Indulgent Treat";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "What's your ideal weekend morning?",
    answers: [
      { emoji: "🥾", text: "Up at dawn for a sunrise hike", personality: "Bold Adventurer" },
      { emoji: "😴", text: "Sleep in until noon, no regrets", personality: "Night Owl" },
      { emoji: "📖", text: "Farmers market and a good book", personality: "Artisan Snob" },
      { emoji: "🍫", text: "Brunch with all the extras", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "You're picking a restaurant. What matters most?",
    answers: [
      { emoji: "🔥", text: "Somewhere with bold, intense flavors", personality: "Bold Adventurer" },
      { emoji: "🌙", text: "Anywhere that's open late", personality: "Night Owl" },
      { emoji: "💎", text: "A hidden gem with a great story behind it", personality: "Artisan Snob" },
      { emoji: "🍰", text: "The place with the best dessert menu", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "What's your travel style?",
    answers: [
      { emoji: "🎒", text: "Backpacking through somewhere I've never been", personality: "Bold Adventurer" },
      { emoji: "✈️", text: "Red-eye flights, I'll sleep on the plane", personality: "Night Owl" },
      { emoji: "🗺️", text: "Curated itinerary of local favorites", personality: "Artisan Snob" },
      { emoji: "🏖️", text: "All-inclusive resort, full relaxation", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "It's Friday night. You're most likely...",
    answers: [
      { emoji: "⚡", text: "Trying a new activity or adventure", personality: "Bold Adventurer" },
      { emoji: "🦇", text: "Just getting started at midnight", personality: "Night Owl" },
      { emoji: "🎨", text: "At a vinyl listening party or art show", personality: "Artisan Snob" },
      { emoji: "🍿", text: "Movie marathon with the best snacks", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { emoji: "💪", text: "Super strength", personality: "Bold Adventurer" },
      { emoji: "👁️", text: "Night vision", personality: "Night Owl" },
      { emoji: "🧠", text: "Photographic memory", personality: "Artisan Snob" },
      { emoji: "✨", text: "Ability to make anything taste amazing", personality: "Indulgent Treat" },
    ],
  },
];

interface PersonalityResult {
  name: Personality;
  coffee: string;
  tagline: string;
  image: string;
}

const personalityResults: Record<Personality, PersonalityResult> = {
  "Bold Adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80",
  },
  "Night Owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80",
  },
  "Artisan Snob": {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
  },
  "Indulgent Treat": {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80",
  },
};

/* ─── Components ───────────────────────────────────────── */

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="flex justify-between text-sm text-brown mb-2">
        <span>Question {current + 1} of {total}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-tan">
        <div
          className="h-2 rounded-full bg-brown transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function QuizQuestion({
  question,
  onAnswer,
}: {
  question: Question;
  onAnswer: (personality: Personality) => void;
}) {
  return (
    <div className="w-full max-w-lg mx-auto">
      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark-brown text-center mb-8">
        {question.question}
      </h2>
      <div className="grid gap-4">
        {question.answers.map((a) => (
          <button
            key={a.text}
            onClick={() => onAnswer(a.personality)}
            className="flex items-center gap-4 w-full p-4 md:p-5 rounded-2xl bg-white border-2 border-tan text-left
                       shadow-sm hover:shadow-md hover:border-brown hover:-translate-y-0.5
                       transition-all duration-200 cursor-pointer"
          >
            <span className="text-2xl shrink-0">{a.emoji}</span>
            <span className="text-dark-brown text-base md:text-lg">{a.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultCard({
  result,
  onRetake,
}: {
  result: PersonalityResult;
  onRetake: () => void;
}) {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <p className="text-brown font-semibold uppercase tracking-widest text-sm mb-2">
        Your Result
      </p>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-dark-brown mb-2">
        You&rsquo;re a {result.name}!
      </h2>
      <p className="text-brown italic text-lg mb-6">&ldquo;{result.tagline}&rdquo;</p>

      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg mb-6">
        <Image
          src={result.image}
          alt={result.coffee}
          fill
          className="object-cover"
          sizes="(max-width: 448px) 100vw, 448px"
          unoptimized
        />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-tan mb-8">
        <p className="text-sm text-brown uppercase tracking-wider mb-1">
          Your Coffee
        </p>
        <p className="font-serif text-2xl font-semibold text-dark-brown">
          {result.coffee}
        </p>
      </div>

      <button
        onClick={onRetake}
        className="px-8 py-3 rounded-full bg-brown text-white font-semibold
                   hover:bg-dark-brown transition-colors duration-200 cursor-pointer"
      >
        Retake Quiz
      </button>
    </div>
  );
}

/* ─── Main Page ────────────────────────────────────────── */

type Screen = "welcome" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  function startQuiz() {
    setAnswers([]);
    setCurrentQ(0);
    setScreen("quiz");
  }

  function handleAnswer(personality: Personality) {
    const next = [...answers, personality];
    setAnswers(next);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult(): PersonalityResult {
    const counts: Record<Personality, number> = {
      "Bold Adventurer": 0,
      "Night Owl": 0,
      "Artisan Snob": 0,
      "Indulgent Treat": 0,
    };
    for (const a of answers) {
      counts[a]++;
    }

    // Find max count
    let max = 0;
    for (const c of Object.values(counts)) {
      if (c > max) max = c;
    }

    // Tie-breaker: first personality matched in answers order
    const tied = (Object.keys(counts) as Personality[]).filter(
      (p) => counts[p] === max
    );
    if (tied.length === 1) return personalityResults[tied[0]];

    // Return first one that appeared in answers
    for (const a of answers) {
      if (tied.includes(a)) return personalityResults[a];
    }
    return personalityResults[tied[0]];
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-12">
      {screen === "welcome" && (
        <div className="text-center max-w-md mx-auto">
          <p className="text-brown font-semibold uppercase tracking-widest text-sm mb-4">
            Basecamp Coffee
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark-brown mb-4 leading-tight">
            Discover Your Coffee Personality
          </h1>
          <p className="text-dark-brown/70 text-lg mb-8">
            Answer 5 quick questions and we&rsquo;ll match you with the coffee
            that fits your vibe.
          </p>
          <button
            onClick={startQuiz}
            className="px-8 py-4 rounded-full bg-brown text-white text-lg font-semibold
                       hover:bg-dark-brown transition-colors duration-200 shadow-md cursor-pointer"
          >
            Start Quiz
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <div className="w-full max-w-lg">
          <ProgressBar current={currentQ} total={questions.length} />
          <QuizQuestion
            key={currentQ}
            question={questions[currentQ]}
            onAnswer={handleAnswer}
          />
        </div>
      )}

      {screen === "result" && (
        <ResultCard result={getResult()} onRetake={startQuiz} />
      )}
    </div>
  );
}
