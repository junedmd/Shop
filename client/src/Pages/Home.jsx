import React, { useState } from "react";
import { questions } from "../data/question";
import { saveAnswer, getAnswers } from "../utils/storage";
import QuestionCard from "../components/QuestionCard";
import NavigationCard from "../components/NavigationCard";

const Home = () => {
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState(getAnswers(sessionId));
  const [started, setStarted] = useState(false);
  
  const handleAnswer = (value) => {
    const qId = questions[current].id;
    saveAnswer(sessionId, qId, value);
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  if (!started) {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Survey</h1>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded"
        onClick={() => setStarted(true)}
      >
        Start
      </button>
    </div>
  );
}
  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">Thanks for completing the survey!</h2>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="max-w-xl mx-auto mt-12">
      <p className="mb-2">Question {current + 1}/{questions.length}</p>

      <QuestionCard
        question={q}
        answer={answers[q.id]}
        onAnswer={handleAnswer}
      />

      <NavigationCard
        onPrev={() => setCurrent((prev) => Math.max(prev - 1, 0))}
        onNext={() => current === questions.length - 1 ? setFinished(true) : setCurrent((prev) => prev + 1)}
        onSkip={() => setCurrent((prev) => Math.min(prev + 1, questions.length - 1))}
        isFirst={current === 0}
        isLast={current === questions.length - 1}
      />
    </div>
  );
};

export default Home;
