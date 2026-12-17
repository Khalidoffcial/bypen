import React, { useCallback, useEffect, useRef, useState } from "react";

// الكود الطويل لا يُكسر سطره: يُمرَّر أفقيًا داخل صندوقه. لكن على الهاتف لا يظهر
// شريط التمرير حتى يلمسه القارئ، فيظن أن السطر انتهى عند الحافة. لذلك نضيف دلالة
// صغيرة: شريط تمرير رفيع ظاهر، وتدرّج خفيف على الحافة البعيدة يختفي عند الوصول
// إلى النهاية. وإذا اتّسع الكود داخل الصندوق فلا شريط ولا تدرّج.
const CodeBlock = ({ children, className = "", ...rest }) => {
  const ref = useRef(null);
  const [scrollable, setScrollable] = useState(false);
  const [atEnd, setAtEnd] = useState(true);
  const [hasBar, setHasBar] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el || !el.clientWidth) return;
    const hidden = el.scrollWidth - el.clientWidth;
    const canScroll = hidden > 2;
    setScrollable(canScroll);
    setAtEnd(!canScroll || el.scrollLeft >= hidden - 2);
    // على الحاسب يأخذ شريط التمرير مساحة أسفل الصندوق، فيتوقف التدرّج فوقه.
    // على الهاتف شريط التمرير عائم ولا يأخذ مساحة، فيغطي التدرّج كامل الارتفاع.
    setHasBar(el.offsetHeight - el.clientHeight - 2 > 4);
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    const frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(measure) : null;
    window.addEventListener("resize", measure);
    let observer = null;
    if (el && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(el);
    }
    // الخطوط تتغيّر بعد التحميل، فيتغيّر عرض السطر معها. نعيد القياس بعدها.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      if (observer) observer.disconnect();
    };
  }, [measure, children]);

  return (
    <div
      className={`lesson__code-wrap${scrollable ? " is-scrollable" : ""}${scrollable && !atEnd ? " has-more" : ""}${scrollable && hasBar ? " has-bar" : ""}`}
    >
      <pre
        ref={ref}
        className={`lesson__code${className ? ` ${className}` : ""}`}
        dir="ltr"
        onScroll={measure}
        {...rest}
      >
        {children}
      </pre>
    </div>
  );
};

export default CodeBlock;
