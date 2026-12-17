import React, { useEffect, useRef, useState } from "react";
import { A4_WIDTH_PX } from "./cvPaper.jsx";

// المعاينة بمقاس A4 الحقيقي، مصغَّرة لتناسب العمود. الورقة نفسها لا تتغيّر
// مقاساتها، فما يراه الزائر هو ما يُطبع حرفًا بحرف.
//
// القياس يتكرر: مرة فورًا، ومرة في الإطار التالي، ومرة بعد وصول الخط، ومرة عند
// كل تغيّر في حجم الورقة. أول قياس وحده قد يقع قبل أن تُحسب أبعاد الورقة، فيبقى
// الغلاف بطول صفر والورقة مخفيّة.
export const FitPaper = ({ children, width = A4_WIDTH_PX }) => {
  const boxRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      const box = boxRef.current;
      const inner = innerRef.current;
      if (!box || !inner) return;
      const available = box.clientWidth;
      if (!available) return;
      // ارتفاع الورقة يُقرأ من الورقة نفسها، لا من غلافها: الغلاف قد يكون
      // مقصوصًا على ارتفاع الحاوية فيعود صفرًا.
      const sheet = inner.firstElementChild;
      const natural = (sheet && sheet.offsetHeight) || inner.offsetHeight;
      if (!natural) return;
      const next = Math.min(1, available / width);
      setScale(next);
      setHeight(natural * next);
    };

    measure();
    const frame = window.requestAnimationFrame(measure);
    const timer = window.setTimeout(measure, 350);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    let observer = null;
    if (typeof window.ResizeObserver === "function") {
      observer = new window.ResizeObserver(measure);
      if (boxRef.current) observer.observe(boxRef.current);
      const sheet = innerRef.current && innerRef.current.firstElementChild;
      if (sheet) observer.observe(sheet);
    }
    window.addEventListener("resize", measure);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [children, width]);

  return (
    <div className="fit" ref={boxRef} style={{ height: height ? `${height}px` : undefined }}>
      <div className="fit__inner" style={{ transform: `scale(${scale})` }} ref={innerRef}>
        {children}
      </div>
    </div>
  );
};

export default FitPaper;
