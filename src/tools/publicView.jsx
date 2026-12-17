import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import Top from "../compontants/top.jsx";
import Footer from "../compontants/footer.jsx";
import { usePrefs } from "../compontants/prefs.jsx";
import { Skeleton } from "../compontants/loading.jsx";
import { beginPending } from "../compontants/pending.js";
import { t } from "./strings.js";
import CvPaper from "./cvPaper.jsx";
import FitPaper from "./fitPaper.jsx";
import PortfolioPage from "./portfolioPage.jsx";
import { loadRecord } from "./share.js";
import "./tools.css";

// صفحة الرابط: تقرأ السجل من الخادم وتعرضه. لا تُفهرس، ولا تُدرج، ولا تعمل إلا
// لمن يملك المعرّف. العنوان نفسه لا يحمل اسم صاحب السيرة.
const useRecord = (id) => {
  const [state, setState] = useState({ status: "loading", record: null });

  useEffect(() => {
    let alive = true;
    const done = beginPending();
    setState({ status: "loading", record: null });

    loadRecord(id)
      .then((record) => {
        if (!alive) return;
        setState({ status: "ok", record });
      })
      .catch((error) => {
        if (!alive) return;
        setState({ status: error && error.code === "expired" ? "expired" : "missing", record: null });
      })
      .finally(() => done());

    return () => {
      alive = false;
      done();
    };
  }, [id]);

  return state;
};

const Frame = ({ children }) => (
  <main className="pub">
    <div className="pub__inner">{children}</div>
  </main>
);

const Notice = ({ lang, expired, kind }) => (
  <div className="pub__notice">
    <h1>{expired ? t(lang, "expired") : t(lang, "notFound")}</h1>
    <Link className="tb-btn tb-btn--primary" to={kind === "portfolio" ? "/tools/portfolio" : "/tools/cv"}>
      {kind === "portfolio" ? t(lang, "backToPortfolio") : t(lang, "backToTool")}
    </Link>
  </div>
);

const Loading = ({ lang }) => (
  <div className="pub__loading">
    <p className="loading-note">{t(lang, "loadingPage")}</p>
    <Skeleton lines={5} media />
  </div>
);

export const CvView = () => {
  const { id } = useParams();
  const { lang } = usePrefs();
  const { status, record } = useRecord(id);

  return (
    <>
      <Helmet>
        <title>{record && record.data && record.data.name ? `${record.data.name} — CV` : "CV | ByPen"}</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Helmet>
      <Top />
      <Frame>
        {status === "loading" ? <Loading lang={lang} /> : null}
        {status === "missing" || status === "expired" ? <Notice lang={lang} expired={status === "expired"} /> : null}
        {status === "ok" && record ? (
          <>
            <div className="pub__bar no-print">
              <button className="tb-btn tb-btn--primary" type="button" onClick={() => window.print()}>
                {t(lang, "downloadPdf")}
              </button>
              <Link className="tb-btn" to="/tools/cv">
                {t(lang, "backToTool")}
              </Link>
            </div>
            <FitPaper>
              <CvPaper data={record.data} images={record.images} lang={lang} />
            </FitPaper>
            <p className="pub__foot no-print">
              <Link to="/tools/cv">{t(lang, "builtWith")}</Link>
            </p>
          </>
        ) : null}
      </Frame>
      <Footer />
    </>
  );
};

export const PortfolioView = () => {
  const { id } = useParams();
  const { lang } = usePrefs();
  const { status, record } = useRecord(id);

  return (
    <>
      <Helmet>
        <title>{record && record.data && record.data.name ? `${record.data.name}` : "Portfolio | ByPen"}</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Helmet>
      <Top />
      <Frame>
        {status === "loading" ? <Loading lang={lang} /> : null}
        {status === "missing" || status === "expired" ? (
          <Notice lang={lang} expired={status === "expired"} kind="portfolio" />
        ) : null}
        {status === "ok" && record ? <PortfolioPage data={record.data} images={record.images} lang={lang} /> : null}
      </Frame>
      <Footer />
    </>
  );
};

export default CvView;
