import React, { useState, useEffect } from "react";
import "./App.css";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const questions = [
  {
    question: "What is the capital of Nepal?",
    options: ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar"],
    answer: "Kathmandu",
  },
  {
    question: "Which planet is Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech",
      "Home Tool",
      "None",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Fastest animal?",
    options: ["Tiger", "Cheetah", "Lion", "Horse"],
    answer: "Cheetah",
  },
  {
    question: "Sun is a?",
    options: ["Planet", "Star", "Galaxy", "Moon"],
    answer: "Star",
  },
  {
    question: "Largest ocean?",
    options: ["Indian", "Pacific", "Atlantic", "Arctic"],
    answer: "Pacific",
  },
  {
    question: "Gas we breathe?",
    options: ["CO2", "Oxygen", "Nitrogen", "Hydrogen"],
    answer: "Oxygen",
  },
  {
    question: "Mount Everest in?",
    options: ["India", "China", "Nepal", "Bhutan"],
    answer: "Nepal",
  },
  {
    question: "JS is?",
    options: ["Language", "Database", "Server", "None"],
    answer: "Language",
  },
];

function App() {
  const [quiz, setQuiz] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(15);
  const [showResult, setShowResult] = useState(false);

  // shuffle questions
  const shuffleQuiz = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setQuiz(shuffled);
  };

  useEffect(() => {
    shuffleQuiz();
  }, []);

  // timer
  useEffect(() => {
    if (selected !== null || showResult) return;

    if (time === 0) {
      nextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time, selected, showResult]);

  const handleAnswer = (option) => {
    if (selected !== null) return;

    setSelected(option);

    if (option === quiz[current].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 1500);
  };

  const nextQuestion = () => {
    setSelected(null);
    setTime(15);

    if (current + 1 >= quiz.length) {
      setShowResult(true);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  const retryQuiz = () => {
    setScore(0);
    setCurrent(0);
    setShowResult(false);
    shuffleQuiz();
  };

  if (quiz.length === 0) return null;

  const progress = ((current + 1) / quiz.length) * 100;

  // chart data
  const data = {
    labels: ["Correct", "Wrong"],
    datasets: [
      {
        data: [score, quiz.length - score],
        backgroundColor: ["#28a745", "#dc3545"],
      },
    ],
  };

  if (showResult) {
    return (
      <div className="container">
        <h1>Quiz Result 🎉</h1>
        <h2>{score} / {quiz.length}</h2>

        <div style={{ width: "250px", margin: "auto" }}>
          <Pie data={data} />
        </div>

        <button className="retry" onClick={retryQuiz}>
          Retry Quiz 🔄
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>General Quiz</h1>

      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="timer">⏳ {time}s</div>

      <h2>{quiz[current].question}</h2>

      <div className="options">
        {quiz[current].options.map((option) => {
          let className = "";

          if (selected) {
            if (option === quiz[current].answer) className = "correct";
            else if (option === selected) className = "wrong";
          }

          return (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              className={className}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
