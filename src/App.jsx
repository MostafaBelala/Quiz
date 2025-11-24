import { use } from "react";

import QuizContextProvider from "./store/quiz-context-provider.jsx";
import { QuizContext } from "./store/quiz-context.jsx";

import QuizApp from "./components/QuizApp/QuizApp";

export default function App() {
  const { resultPageView } = use(QuizContext);
  return (
    <QuizContextProvider>
      <QuizApp />
    </QuizContextProvider>
  );
}
