import { use } from "react";
import { QuizContext } from "../../store/quiz-context.jsx";
import Quistion from "../Quistion/Quistion";
import Result from "../Result/Result";

export default function QuizApp() {
  const { resultPageView } = use(QuizContext);

  return resultPageView ? <Result /> : <Quistion />;
}
