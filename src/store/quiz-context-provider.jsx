import { useState, useEffect } from "react";
import { QuizContext } from "./quiz-context.jsx";
import QUISTIONS from "../quistionsData.js";

export default function QuizContextProvider({ children }) {
  const [quizState, setQuizState] = useState({
    currentQuestionIndex: 0,
    currentSelectedChoice: "",
    score: 0,
    timer: 5000,
    answers: [],
    resultPageView: false,
  });
  const [remainingTime, setRemainingTime] = useState(QuizContext.timer);

  function onClickNext() {
    if (quizState.currentQuestionIndex === QUISTIONS.length - 1) return;
    setQuizState((prevState) => {
      return {
        ...prevState,
        currentQuestionIndex: prevState.currentQuestionIndex + 1,
      };
    });
  }

  function onClickBack() {
    if (quizState.currentQuestionIndex === 0) return;
    setQuizState((prevState) => {
      return {
        ...prevState,
        currentQuestionIndex: prevState.currentQuestionIndex - 1,
      };
    });
  }

  function onFinishQuiz() {
    setQuizState((prevState) => {
      return {
        ...prevState,
        resultPageView: true,
      };
    });
  }

  function onAnswerQuistion(choice) {
    if (quizState.answers[quizState.currentQuestionIndex] == undefined) {
      setQuizState((prev) => {
        const newAnswers = [...prev.answers];
        newAnswers[prev.currentQuestionIndex] = {
          choiced: choice,
          isCorrect: choice == QUISTIONS[quizState.currentQuestionIndex].answer,
          score:
            choice == QUISTIONS[quizState.currentQuestionIndex].answer
              ? (prev.score += 20)
              : prev.score,
        };
        return {
          ...prev,
          answers: newAnswers,
        };
      });
      setTimeout(() => {
        if (quizState.answers.length < QUISTIONS.length - 1) onClickNext();
        else onFinishQuiz();
      }, 2000);
    }
  }

  const quizContextValue = {
    quistions: QUISTIONS,
    currentQuestionIndex: quizState.currentQuestionIndex,
    score: quizState.score,
    answers: quizState.answers,
    timer: quizState.timer,
    next: onClickNext,
    back: onClickBack,
    choiced: quizState.answers[quizState.currentQuestionIndex]?.choiced,
    submitAnswer: onAnswerQuistion,
    resultPageView: quizState.resultPageView,
    setRemainingTime,
    remainingTime,
  };

  return <QuizContext value={quizContextValue}>{children}</QuizContext>;
}
