import { createContext } from "react";

export const QuizContext = createContext({
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  answers: [],
  resultPageView: false,
  submitAnswer: () => {},
  onClickNext: () => {},
  onClickBack: () => {},
  resetTimer: () => {},
  timer: 5000,
  setRemainingTime: () => {},
});
