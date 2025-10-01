import React from "react";

const QuestionCard = ({ question, answer, onAnswer }) => {
  if (!question) return null;

  return (
    <div className="p-6 bg-white shadow rounded-xl">
      <h2 className="text-lg font-semibold mb-4">{question.text}</h2>

      {question.type === "rating" && (
        <div className="flex gap-2">
          {[...Array(question.scale)].map((_, i) => (
            <button
              key={i}
              onClick={() => onAnswer(i + 1)}
              className={`px-3 py-1 rounded ${
                answer === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {question.type === "text" && (
        <textarea
          value={answer || ""}  
          onChange={(e) => onAnswer(e.target.value)} 
          className="w-full p-2 border rounded"
          placeholder="Your feedback..."
        />
      )}
    </div>
  );
};

export default QuestionCard;
