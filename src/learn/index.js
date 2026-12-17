// مكتبة المسارات: كل مسار ملف بيانات مستقل، وهذا الملف يجمعها ويوفر أدوات القراءة.
import html from "./html.js";

export const TRACKS = [html];

export const trackById = (id) => TRACKS.find((track) => track.id === id) || null;

export const chapterById = (track, id) =>
  (track ? track.chapters.find((chapter) => chapter.id === id) : null) || null;

export const label = (value, lang) => (value && (value[lang] || value.ar)) || "";

export const trackMinutes = (track) =>
  track.chapters.reduce((sum, chapter) => sum + (chapter.minutes || 0), 0);
