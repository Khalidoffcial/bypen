// ما بين محرّر الأداة والخادم: تصغير الصور في المتصفح، نشر السجل، قراءته، حذفه،
// والمسودة المحلية. لا شيء يُرفع قبل أن يضغط الزائر «أنشئ رابطًا».
const API = "/api/share";

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;

export const readDraft = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return value && typeof value === "object" ? value : fallback;
  } catch (error) {
    return fallback;
  }
};

export const writeDraft = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* التخزين ممتلئ أو معطّل: المسودة تبقى في الجلسة وحدها */
  }
};

export const clearDraft = (key) => {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    /* لا شيء */
  }
};

// روابط أنشأها صاحب هذا المتصفح، مع مفتاح الحذف الخاص بكل واحد.
export const readLinks = (key) => {
  const value = readDraft(key, []);
  return Array.isArray(value) ? value.filter((item) => item && item.id) : [];
};

export const addLink = (key, link) => {
  const rows = readLinks(key).filter((item) => item.id !== link.id);
  writeDraft(key, [link, ...rows].slice(0, 12));
};

export const dropLink = (key, id) => {
  writeDraft(
    key,
    readLinks(key).filter((item) => item.id !== id)
  );
};

const loadBitmap = async (file) => {
  if (window.createImageBitmap) {
    try {
      return await window.createImageBitmap(file);
    } catch (error) {
      /* نكمل بالطريق الثاني */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise((resolve, reject) => {
      const element = new window.Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("bad_image"));
      element.src = url;
    });
    return image;
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};

// تصغير في المتصفح قبل الرفع: صورة الهاتف 4 ميجابايت تصبح 60 كيلوبايت،
// والسيرة لا تحتاج أكثر من ذلك.
export const shrinkImage = async (file, { max = 900, square = false, quality = 0.84 } = {}) => {
  if (!file) throw new Error("bad_image");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("too_large");
  const source = await loadBitmap(file);
  const sourceWidth = source.width || source.naturalWidth;
  const sourceHeight = source.height || source.naturalHeight;
  if (!sourceWidth || !sourceHeight) throw new Error("bad_image");

  let width = sourceWidth;
  let height = sourceHeight;
  if (square) {
    const side = Math.min(sourceWidth, sourceHeight);
    width = Math.min(side, max);
    height = width;
  } else if (Math.max(sourceWidth, sourceHeight) > max) {
    const scale = max / Math.max(sourceWidth, sourceHeight);
    width = Math.round(sourceWidth * scale);
    height = Math.round(sourceHeight * scale);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  // الخلفية بيضاء: صور PNG الشفافة تصبح سوداء في PDF بلا هذا السطر.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  if (square) {
    const side = Math.min(sourceWidth, sourceHeight);
    const offsetX = (sourceWidth - side) / 2;
    const offsetY = (sourceHeight - side) / 2;
    context.drawImage(source, offsetX, offsetY, side, side, 0, 0, width, height);
  } else {
    context.drawImage(source, 0, 0, width, height);
  }
  if (source.close) source.close();

  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { dataUrl, width, height };
};

const call = async (payload) => {
  const response = await fetch(API, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  let body = null;
  try {
    body = await response.json();
  } catch (error) {
    body = null;
  }
  if (!response.ok) {
    const code = (body && body.error) || `http_${response.status}`;
    const error = new Error(code);
    error.code = code;
    throw error;
  }
  return body;
};

export const publish = (kind, data, images) => call({ action: "create", kind, data, images });

export const remove = (id, key) => call({ action: "delete", id, key });

export const loadRecord = async (id) => {
  const response = await fetch(`${API}?id=${encodeURIComponent(id)}`, { cache: "no-store" });
  if (response.status === 410) {
    const error = new Error("expired");
    error.code = "expired";
    throw error;
  }
  if (!response.ok) {
    const error = new Error("not_found");
    error.code = "not_found";
    throw error;
  }
  return response.json();
};

export const formatDate = (value, lang) => {
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(lang === "en" ? "en-GB" : "ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    return "";
  }
};

export const daysLeft = (expiresAt) => {
  const end = new Date(expiresAt).getTime();
  if (Number.isNaN(end)) return 0;
  return Math.max(0, Math.ceil((end - Date.now()) / 86400000));
};
