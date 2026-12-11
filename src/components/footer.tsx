import { SiInstagram, SiYoutube, SiLinkedin, SiTiktok, SiX } from "react-icons/si";

export default function Footer() {
  // 固定ヒットエリア + 中央寄せ（アイコンは w/h 固定）
  const btn =
    "inline-flex w-10 h-10 items-center justify-center rounded-sm " +
    "hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40";
  const svg = "block w-6 h-6"; // ← これで文字幅依存を排除

  return (
    <footer className="mt-10 border-t border-[hsl(var(--border))]">
      <div className="container container-px mx-auto max-w-screen-lg py-12 md:py-16 text-center">
        <p className="text-sm md:text-base mb-8">
          © 2025 <span className="text-accent">@copilot_shogo</span>. All rights reserved.
        </p>

        {/* 直下の要素同士に margin-left を強制付与して確実に離す */}
        <nav aria-label="Social links" className="mt-30">
          <div className="flex items-center justify-center [&>*+*]:ml-8 md:[&>*+*]:ml-10">
            <a href="https://instagram.com/copilot_shogo" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={btn} title="Instagram">
              <SiInstagram className={svg} />
            </a>
            <a href="https://www.youtube.com/@copilot_shogo" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={btn} title="YouTube">
              <SiYoutube className={svg} />
            </a>
            <a href="https://www.linkedin.com/in/USERNAME" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={btn} title="LinkedIn">
              <SiLinkedin className={svg} />
            </a>
            <a href="https://x.com/USERNAME" target="_blank" rel="noopener noreferrer" aria-label="X" className={btn} title="X">
              <SiX className={svg} />
            </a>
            <a href="https://www.tiktok.com/@copilot_shogo" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={btn} title="TikTok">
              <SiTiktok className={svg} />
            </a>
          </div>
        </nav>
      </div>
    </footer>
  );
}
