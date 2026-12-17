import facebook from "../image/facebook.png";
import whatsapp from "../image/apple.png";
import telegram from "../image/telegram.png";
import linkedin from "../image/linkedin.png";
import x from "../image/twitter.png";

const LABELS = {
  facebook: "فيسبوك",
  twitter: "تويتر",
  whatsapp: "واتساب",
  linkedin: "لينكدإن",
  telegram: "تيليجرام",
};

const ICONS = {
  facebook,
  twitter: x,
  whatsapp,
  linkedin,
  telegram,
};

const SocialShare = ({
  title = "",
  text = "",
  url = "",
  platforms = ["facebook", "twitter", "whatsapp"],
}) => {
  const safeUrl = url || (typeof window !== "undefined" ? window.location.href : "");
  const safeTitle = String(title || "").trim();
  const message = String(text || "").trim() || safeTitle || "ByPen";

  const encodedUrl = encodeURIComponent(safeUrl);
  const encodedText = encodeURIComponent(message);
  const encodedTitle = encodeURIComponent(safeTitle || "ByPen");

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedText}`,
    telegram: `https://telegram.me/share/url?url=${encodedUrl}&text=${encodedText}`,
  };

  return (
    <div className="socialshared" aria-label="مشاركة المقالة">
      {platforms.map((platform) =>
        shareLinks[platform] ? (
          <a
            key={platform}
            href={shareLinks[platform]}
            target="_blank"
            rel="noopener noreferrer"
            className="share-btn"
            title={`مشاركة على ${LABELS[platform]}`}
          >
            <img src={ICONS[platform]} alt="" />
            <span>{LABELS[platform]}</span>
          </a>
        ) : null
      )}
    </div>
  );
};

export default SocialShare;
