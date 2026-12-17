import React from "react";
import { t } from "./strings.js";
import CodeBlock from "./codeBlock.jsx";

// عرض كتل الدرس: فقرة، عنوان، قائمة، كود، أمثلة مزدوجة، تمرين، حل، ملاحظة.
// يستخدمه مسار الدورات القصيرة ومسار مكتبة المراجع.
const Blocks = ({ blocks, dir, lang }) => (
  <div className="lesson__body" dir={dir} lang={lang}>
    {blocks.map((block, index) => {
      const key = `${block.kind}-${index}`;
      if (block.kind === "h") return <h3 className="lesson__h" key={key}>{block.text}</h3>;
      if (block.kind === "p") return <p className="lesson__p" key={key}>{block.text}</p>;
      if (block.kind === "code") return <CodeBlock key={key}>{block.text}</CodeBlock>;
      if (block.kind === "list")
        return (
          <ul className="lesson__list" key={key}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      if (block.kind === "pairs")
        return (
          <ul className="lesson__pairs" key={key}>
            {block.items.map((pair) => (
              <li className="lesson__pair" key={pair.en}>
                <span className="lesson__pair-en" dir="ltr" lang="en">{pair.en}</span>
                <span className="lesson__pair-ar" dir="rtl" lang="ar">{pair.ar}</span>
              </li>
            ))}
          </ul>
        );
      if (block.kind === "exercise")
        return (
          <ol className="lesson__exercise" key={key}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      if (block.kind === "answers")
        return (
          <details className="lesson__answers" key={key}>
            <summary>{t(lang, "showAnswers")}</summary>
            <ul>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        );
      if (block.kind === "tip") return <p className="lesson__tip" key={key}>{block.text}</p>;
      return null;
    })}
  </div>
);

export default Blocks;
