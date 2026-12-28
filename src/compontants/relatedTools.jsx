import React from "react";
import { Link } from "react-router-dom";
import { relatedFor } from "../tools/toolList.js";

// «أدوات أخرى»: تُبنى من سجل الأدوات نفسه، فتُضاف أي أداة جديدة إلى كل الصفحات
// وحدها، ولا تبقى صفحة تعرف نصف المجموعة.
const RelatedTools = ({ current, lang, label }) => {
  const tools = relatedFor(current, lang);
  if (!tools.length) return null;

  return (
    <section className="tools-related">
      {label ? <h2 className="tools-related__title">{label}</h2> : null}
      <p className="age__related">
        {tools.map((tool) => (
          <Link key={tool.to} to={tool.to}>
            {tool.title}
          </Link>
        ))}
      </p>
    </section>
  );
};

export default RelatedTools;
