// مكتبة المسارات: كل مسار ملف بيانات مستقل، وهذا الملف يجمعها ويوفر أدوات القراءة.
import html from "./html.js";
import css from "./css.js";
import javascript from "./javascript.js";
import python from "./python.js";
import ai from "./ai.js";
import networking from "./networking.js";
import excel from "./excel.js";
import git from "./git.js";
import sql from "./sql.js";
import security from "./security.js";
import aiRisks from "./ai-risks.js";
import aiIncome from "./ai-income.js";
import aiAssist from "./ai-assist.js";
import aiData from "./ai-data.js";
import aiApi from "./ai-api.js";
import prompting from "./prompting.js";

export const TRACKS = [html, css, javascript, python, ai, networking, excel, git, sql, security, aiRisks, aiIncome, aiAssist, prompting, aiApi, aiData];

export const trackById = (id) => TRACKS.find((track) => track.id === id) || null;

export const chapterById = (track, id) =>
  (track ? track.chapters.find((chapter) => chapter.id === id) : null) || null;

export const label = (value, lang) => (value && (value[lang] || value.ar)) || "";

export const trackMinutes = (track) =>
  track.chapters.reduce((sum, chapter) => sum + (chapter.minutes || 0), 0);
