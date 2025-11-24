import "./Quistion.css";
import { use } from "react";
import { QuizContext } from "../../store/quiz-context.jsx";
import Progress from "../Progress/Progress";
import Button from "../Button/Button";

export default function Quistion() {
  const {
    quistions,
    submitAnswer,
    currentQuestionIndex,
    next,
    back,
    timer,
    choiced,
  } = use(QuizContext);

  return (
    <div className="quiz-container">
      <div className="quiz">
        <Progress timer={timer} />
        <div>
          <h2>{quistions[currentQuestionIndex].quistion}</h2>
        </div>
        <div>
          <ul className={choiced ? "mode" : ""}>
            {quistions[currentQuestionIndex].choices.map((choice, i) => {
              let classState = "";
              if (choiced) {
                if (choiced == quistions[currentQuestionIndex].answer)
                  classState = "right-choice";
                else if (choiced != quistions[currentQuestionIndex].answer)
                  classState = "wrong-choice";
              }
              return (
                <li key={i}>
                  <button
                    onClick={() => submitAnswer(choice)}
                    className={choice == choiced ? classState : ""}
                  >
                    {choice}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="btns-container">
          {/* <Button className={"action-btn"} onClick={back}>
            Back
          </Button>
          <Button className={"action-btn"} onClick={next}>
            Next
          </Button> */}
        </div>
      </div>
    </div>
  );
}
