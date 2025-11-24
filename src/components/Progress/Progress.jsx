import { useState, useEffect, use } from "react";
import { QuizContext } from "../../store/quiz-context.jsx";
import "./Progress.css";

export default function Progress() {
  const { timer, currentQuestionIndex, answers, next, submitAnswer } =
    use(QuizContext);
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    setRemainingTime(timer);
    const interval = setInterval(() => {
      setRemainingTime((remainingTime) => remainingTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, [currentQuestionIndex]);

  if (remainingTime == 0) {
    submitAnswer(null);
  }
  let classState = "";
  if (answers[currentQuestionIndex]?.isCorrect) classState = "correct-answer";
  else if (answers[currentQuestionIndex]?.isCorrect == false)
    classState = "wrong-answer";
  return <progress value={remainingTime} max={timer} className={classState} />;
}
