// عدّاد العمل الجاري: أي صفحة تنتظر بيانات تعلن البدء والانتهاء، وشريط التحميل
// يقرأ العدّاد. الغرض أن يبقى الشريط ظاهرًا ما دام شيء ينتظر فعلًا، بدل أن يختفي
// بعد مدة ثابتة كأنه وميض.
const listeners = new Set();
let count = 0;

const notify = () => {
  listeners.forEach((listener) => listener(count));
};

// يعيد دالة إنهاء تُستدعى مرة واحدة؛ نداءها مرتين لا ينقص العدّاد مرتين.
export const beginPending = () => {
  count += 1;
  notify();
  let open = true;
  return () => {
    if (!open) return;
    open = false;
    count = Math.max(0, count - 1);
    notify();
  };
};

export const pendingCount = () => count;

export const subscribePending = (listener) => {
  listeners.add(listener);
  listener(count);
  return () => {
    listeners.delete(listener);
  };
};
