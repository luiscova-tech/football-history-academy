"use client";

import { useMemo, useState } from "react";

import { Card, Heading, ProgressBar, Text } from "@/design-system";
import { CheckIcon, CloseIcon } from "@/design-system/icons";

export interface LessonQuizQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

interface LessonQuizProps {
  title?: string;
  questions: LessonQuizQuestion[];
}

export default function LessonQuiz({
  title = "Comprueba lo que aprendiste",
  questions,
}: LessonQuizProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number | undefined>
  >({});

  const answeredCount = useMemo(
    () => Object.keys(selectedAnswers).length,
    [selectedAnswers]
  );

  const correctCount = useMemo(
    () =>
      questions.reduce((count, question, index) => {
        return selectedAnswers[index] === question.answerIndex
          ? count + 1
          : count;
      }, 0),
    [questions, selectedAnswers]
  );

  if (!questions.length) {
    return null;
  }

  return (
    <Card className="space-y-6">
      <div className="space-y-3">
        <Text
          variant="caption"
          className="font-oswald font-semibold uppercase tracking-[0.08em] text-gold"
        >
          Quiz
        </Text>
        <Heading level={2}>{title}</Heading>
        <ProgressBar
          value={(answeredCount / questions.length) * 100}
          label={`${answeredCount}/${questions.length} respondidas`}
        />
      </div>

      <div className="space-y-5">
        {questions.map((question, questionIndex) => {
          const selected = selectedAnswers[questionIndex];
          const answered = typeof selected === "number";
          const isCorrect = selected === question.answerIndex;

          return (
            <div
              key={`${question.prompt}-${questionIndex}`}
              className="rounded-2xl border border-[rgba(11,61,43,0.08)] bg-cream p-4"
            >
              <Text
                variant="caption"
                className="font-oswald font-semibold uppercase tracking-[0.08em] text-gold"
              >
                Pregunta {questionIndex + 1}
              </Text>
              <Heading level={3} className="mt-1.5">
                {question.prompt}
              </Heading>

              <div className="mt-4 flex flex-col gap-2.5">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const optionIsCorrect = optionIndex === question.answerIndex;

                  let stateClasses =
                    "border-[rgba(11,61,43,0.1)] bg-white text-ink";

                  if (answered) {
                    if (optionIsCorrect) {
                      stateClasses = "border-success bg-success-bg text-ink";
                    } else if (isSelected) {
                      stateClasses = "border-danger bg-danger-bg text-ink";
                    }
                  } else if (isSelected) {
                    stateClasses = "border-pitch bg-cream text-ink";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        setSelectedAnswers((current) => ({
                          ...current,
                          [questionIndex]: optionIndex,
                        }))
                      }
                      className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left font-oswald text-[14.5px] font-medium transition-colors disabled:cursor-default ${stateClasses}`}
                    >
                      <span>{option}</span>
                      {answered && optionIsCorrect && (
                        <CheckIcon size={19} className="text-success" />
                      )}
                      {answered && !optionIsCorrect && isSelected && (
                        <CloseIcon size={17} className="text-danger" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && question.explanation && (
                <Text variant="caption" className="mt-3">
                  {isCorrect ? "Correcto." : "Revisa la respuesta."}{" "}
                  {question.explanation}
                </Text>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-cream-muted p-4">
        <Text variant="caption">
          {correctCount} / {questions.length} correctas
        </Text>

        <Text variant="caption">
          {answeredCount} / {questions.length} respondidas
        </Text>
      </div>
    </Card>
  );
}
