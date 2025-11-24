import { use } from "react";
import { QuizContext } from "../../store/quiz-context";
import checklistIcon from "../../assets/checklist.png";
import "./Result.css";

export default function Result() {
  const { answers, score, quistions } = use(QuizContext);

  return (
    <>
      <div className="result">
        <div className="results-header">
          <img src={checklistIcon} alt="" />
          <h1>Quiz Completed! 🥳</h1>
        </div>
        <ul className="results-list">
          {answers.map((answer, i) => {
            return (
              <li
                key={i}
                className={answer.isCorrect ? "right-answer" : "wrong-answer"}
              >
                <span
                  className={answer.choiced == null ? "does-not-answered" : ""}
                >{`${i + 1}) ${
                  answer.choiced == null ? "does not answered" : answer.choiced
                }`}</span>
                <div>
                  <span className="correct-answer-label">
                    {!answer.isCorrect ? "Correct Answer: " : null}
                  </span>
                  <span className="actual-correct-answer">
                    {!answer.isCorrect ? quistions[i].answer : null}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <div>
          <h2>Total Score: {`${score} / ${quistions.length * 20}`}</h2>
        </div>
      </div>
      <p className="love">made by ❤️ with mostafa belala</p>
    </>
  );
}
