import React, { useMemo, useState } from "react";
import { usePrefs } from "./prefs.jsx";
import { t } from "./strings.js";
import { quizFor } from "../learn/quizzes.js";

// اختبار قصير في آخر الفصل: سؤالان، تغذية راجعة فورية بعد كل اختيار، ونتيجة في النهاية.
// ترتيب الخيارات يُخلط بترتيب ثابت لكل سؤال، فلا يظهر الجواب الصحيح في المكان نفسه دائمًا
// ولا يتغير الترتيب بين الزيارات.
const hash = (text) => {
  let value = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
};

const random = (seed) => {
  let state = seed || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
};

const orderFor = (question) => {
  const indexes = question.options.map((_, index) => index);
  const next = random(hash(question.q));
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const pick = Math.floor(next() * (index + 1));
    const swap = indexes[index];
    indexes[index] = indexes[pick];
    indexes[pick] = swap;
  }
  return indexes;
};

const ChapterQuiz = ({ trackId, chapterId }) => {
  const { lang } = usePrefs();
  const questions = useMemo(() => quizFor(trackId, chapterId), [trackId, chapterId]);
  const [picks, setPicks] = useState({});

  if (!questions.length) return null;

  const orders = questions.map(orderFor);
  const answered = questions.filter((question, index) => picks[index] !== undefined).length;
  const correct = questions.filter((question, index) => picks[index] === question.a).length;
  const finished = answered === questions.length;

  const pick = (index, option) => {
    if (picks[index] !== undefined) return;
    setPicks((current) => ({ ...current, [index]: option }));
  };

  return (
    <section className="chapter__block quiz" id="quiz" aria-label={t(lang, "quiz")}>
      <div className="chapter__block-head">
        <h3 className="chapter__label">{t(lang, "quiz")}</h3>
        <span className="quiz__count">{t(lang, "quizProgress", answered, questions.length)}</span>
      </div>

      {questions.map((question, index) => {
        const chosen = picks[index];
        const done = chosen !== undefined;
        return (
          <div className="quiz__item" key={question.q}>
            <p className="quiz__q">
              <span className="quiz__num">{index + 1}</span>
              {question.q}
            </p>
            <div className="quiz__options">
              {orders[index].map((optionIndex) => {
                const option = question.options[optionIndex];
                const isRight = option === question.a;
                const state = !done ? "" : isRight ? " is-correct" : option === chosen ? " is-wrong" : " is-dim";
                return (
                  <button
                    type="button"
                    key={option}
                    className={`quiz__option${state}`}
                    onClick={() => pick(index, option)}
                    disabled={done}
                    aria-pressed={chosen === option}
                  >
                    <span className="quiz__mark" aria-hidden="true">
                      {!done ? "" : isRight ? "✓" : option === chosen ? "×" : ""}
                    </span>
                    <span className="quiz__text">{option}</span>
                  </button>
                );
              })}
            </div>
            {done ? (
              <p className={`quiz__feedback${chosen === question.a ? " is-right" : " is-wrong"}`} role="status">
                <strong>{chosen === question.a ? t(lang, "quizRight") : t(lang, "quizWrong")}</strong>{" "}
                {question.why}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="quiz__foot">
        {finished ? (
          <p className="quiz__score" role="status">
            {t(lang, "quizScore", correct, questions.length)}
          </p>
        ) : (
          <p className="quiz__hint">{t(lang, "quizHint")}</p>
        )}
        <button type="button" className="quiz__retry" onClick={() => setPicks({})} disabled={!answered}>
          {t(lang, "quizRetry")}
        </button>
      </div>
    </section>
  );
};

export default ChapterQuiz;
