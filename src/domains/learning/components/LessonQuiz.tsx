"use client";

import { useMemo, useState } from "react";

import { Button, Card, Heading, Text } from "@/design-system";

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
      <div className="space-y-2">
        <Heading level={2}>{title}</Heading>
        <Text>Responde y recibe feedback al instante.</Text>
      </div>

      <div className="space-y-4">
        {questions.map((question, questionIndex) => {
          const selected = selectedAnswers[questionIndex];
          const answered = typeof selected === "number";
          const isCorrect = selected === question.answerIndex;

          return (
            <div
              key={`${question.prompt}-${questionIndex}`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <Heading level={3}>{question.prompt}</Heading>

              <div className="mt-4 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const optionIsCorrect = optionIndex === question.answerIndex;

                  let optionClassName = "w-full justify-start text-left";

                  if (answered) {
                    if (optionIsCorrect) {
                      optionClassName += " border-teal-600 bg-teal-50 text-teal-900";
                    } else if (isSelected) {
                      optionClassName += " border-rose-600 bg-rose-50 text-rose-800";
                    }
                  } else if (isSelected) {
                    optionClassName += " border-slate-900";
                  }

                  return (
                    <Button
                      key={option}
                      type="button"
                      variant="secondary"
                      size="sm"
                      className={optionClassName}
                      onClick={() =>
                        setSelectedAnswers((current) => ({
                          ...current,
                          [questionIndex]: optionIndex,
                        }))
                      }
                    >
                      {option}
                    </Button>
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

      <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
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