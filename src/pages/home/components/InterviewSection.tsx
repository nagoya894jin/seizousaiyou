import { useState, useCallback } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import WaveDivider from './WaveDivider';
import SideDecorations from '@/components/feature/SideDecorations';

const interviews = [
  {
    id: 1,
    category1: 'SCM',
    category2: '製造',
    message: 'さまざまな活動を通じて\n成長が実感できる製造現場',
    src: "https://static.readdy.ai/image/d96d53599c4f6f8247d9f55f261a17d8/15cbf53de208a3d7dbbf66cea5772c2c.png",
  },
  {
    id: 2,
    category1: 'SCM',
    category2: '物流',
    message: '持続可能で柔軟な\n輸送網の構築を目指す面白さ',
    src: "https://public.readdy.ai/ai/img_res/65314368-0ecc-42e5-b614-38b5b0a540a3.png",
  },
  {
    id: 3,
    category1: 'SCM',
    category2: '企画',
    message: '努力して生み出した改善が\n大きな数字になる醍醐味',
    src: "https://public.readdy.ai/ai/img_res/b3df80cc-cc88-488e-a087-b6985e895f72.png",
  },
  {
    id: 4,
    category1: '営業',
    category2: 'チェーンストアチャネル',
    message: 'お得意さまやお客さまへの貢献が\n大きなやりがいになっています',
    src: "https://public.readdy.ai/ai/img_res/fe20c363-8077-4621-873f-e21e75c980df.png",
  },
  {
    id: 5,
    category1: '営業',
    category2: 'フードサービスチャネル',
    message: '悔しさを成長の糧にして\n価値の提供にこだわりを',
    src: "https://public.readdy.ai/ai/img_res/c55b0024-4c10-40e1-8bbd-0c5382eee7e3.png",
  },
  {
    id: 6,
    category1: '営業',
    category2: 'ベンディングチャネル',
    message: '人として信頼されることが\n互いのハッピーにつながっていく',
    src: "https://public.readdy.ai/ai/img_res/12cc835d-d2bd-48cc-99c4-3b650de112ce.png",
  },
];

export default function InterviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const ref = useScrollReveal<HTMLDivElement>(0.1, 120);

  const startXRef = { current: 0 };

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex(index);
      setTimeout(() => setIsAnimating(false), 350);
    },
    [isAnimating]
  );

  const goPrev = () => goTo((activeIndex - 1 + interviews.length) % interviews.length);
  const goNext = () => goTo((activeIndex + 1) % interviews.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = startXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? goNext() : goPrev();
  };

  const len = interviews.length;
  const prevIdx = (activeIndex - 1 + len) % len;
  const nextIdx = (activeIndex + 1) % len;

  return (
    <div className="relative bg-[#f2f3f5] overflow-hidden">
      {/* 両サイド装飾円 */}
      <SideDecorations variant="navy" pattern={3} />
      <div
        ref={ref}
        className="py-16 lg:py-20"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="max-w-[1160px] mx-auto px-4 lg:px-10">
          {/* Section title */}
          <div className="js-in-view text-center mb-10 lg:mb-12">
            <h3
              style={{
                fontFamily: 'Noto Sans JP, sans-serif',
                fontSize: 'clamp(17px, 1.0vw + 10px, 20px)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#333333',
                lineHeight: 1.5,
              }}
            >
              社員インタビュー
            </h3>
          </div>

          {/* Slider */}
          <div className="js-in-view relative select-none">

            {/* Desktop: prev + active + next */}
            <div className="hidden lg:flex items-start justify-center gap-4 relative">
              {/* Prev arrow */}
              <button
                onClick={goPrev}
                className="absolute z-20 flex items-center justify-center rounded-full bg-white border border-[#d0d8e8] hover:bg-[#00205B] hover:border-[#00205B] hover:text-white text-[#00205B] transition-all duration-200 cursor-pointer"
                style={{
                  width: '48px',
                  height: '48px',
                  left: '-4px',
                  top: '48%',
                  transform: 'translateY(-50%)',
                }}
                aria-label="前へ"
              >
                <i className="ri-arrow-left-s-line text-xl" style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
              </button>

              {/* Prev card */}
              <div
                className="flex-shrink-0 transition-all duration-300"
                style={{ width: '248px', opacity: 0.6, transform: 'scale(0.92)', paddingTop: '72px' }}
              >
                <InterviewCard interview={interviews[prevIdx]} isActive={false} />
              </div>

              {/* Active card */}
              <div
                className="flex-shrink-0 relative z-10 transition-all duration-300"
                style={{ width: '320px', paddingTop: '90px' }}
              >
                <InterviewCard interview={interviews[activeIndex]} isActive />
              </div>

              {/* Next card */}
              <div
                className="flex-shrink-0 transition-all duration-300"
                style={{ width: '248px', opacity: 0.6, transform: 'scale(0.92)', paddingTop: '72px' }}
              >
                <InterviewCard interview={interviews[nextIdx]} isActive={false} />
              </div>

              {/* Next arrow */}
              <button
                onClick={goNext}
                className="absolute z-20 flex items-center justify-center rounded-full bg-white border border-[#d0d8e8] hover:bg-[#00205B] hover:border-[#00205B] hover:text-white text-[#00205B] transition-all duration-200 cursor-pointer"
                style={{
                  width: '48px',
                  height: '48px',
                  right: '-4px',
                  top: '48%',
                  transform: 'translateY(-50%)',
                }}
                aria-label="次へ"
              >
                <i className="ri-arrow-right-s-line text-xl" style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
              </button>
            </div>

            {/* Mobile single card */}
            <div className="lg:hidden flex items-center justify-center relative px-10">
              <div className="w-full max-w-[300px]">
                <InterviewCard interview={interviews[activeIndex]} isActive />
              </div>
              <button
                onClick={goPrev}
                className="absolute left-0 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#d0d8e8] text-[#00205B] cursor-pointer"
                style={{ top: '30%', transform: 'translateY(-50%)' }}
                aria-label="前へ"
              >
                <i className="ri-arrow-left-s-line text-lg" style={{ width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
              </button>
              <button
                onClick={goNext}
                className="absolute right-0 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#d0d8e8] text-[#00205B] cursor-pointer"
                style={{ top: '30%', transform: 'translateY(-50%)' }}
                aria-label="次へ"
              >
                <i className="ri-arrow-right-s-line text-lg" style={{ width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
              </button>
            </div>
          </div>

          <div className="js-in-view flex items-center justify-center gap-[10px] mt-8">
            {interviews.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`slider-dot cursor-pointer ${i === activeIndex ? 'active' : ''}`}
                aria-selected={i === activeIndex}
                aria-label={`スライド ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Wave bottom: #f2f3f5 → #f2f3f5 (同じ色で滑らかに繋がる) */}
      <WaveDivider type="wave2-bottom" fillColor="#f2f3f5" bgColor="#f2f3f5" />
    </div>
  );
}

interface InterviewCardProps {
  interview: (typeof interviews)[0];
  isActive: boolean;
}

function InterviewCard({ interview, isActive }: InterviewCardProps) {
  return (
    <div className="flex flex-col items-center">
      {/* 写真エリア - 枠から人が上にはみ出す */}
      <div className="relative" style={{ width: '100%', aspectRatio: '3/4', overflow: 'visible' }}>
        {/* 角丸枠（背景色）- 下寄りに配置 → 上端から人物がはみ出す - z-index 1 */}
        <div
          className={`absolute left-0 right-0 rounded-[28px] transition-all duration-300 ${isActive ? 'bg-[#e60012]' : 'bg-[#eeeeee]'}`}
          style={{ zIndex: 1, bottom: 0, height: '76%' }}
        />
        {/* 人物写真（背景透過PNG）- object-cover で枠の上を突き抜ける - z-index 2 */}
        <img
          src={interview.src}
          alt=""
          className="absolute left-0 w-full"
          style={{
            bottom: 0,
            height: '130%',
            objectFit: 'cover',
            objectPosition: 'top center',
            zIndex: 2,
            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.14))',
          }}
        />
      </div>

      {/* テキストエリア - 枠の下に配置 */}
      <div className="mt-3 text-center w-full px-1">
        {isActive && (
          <p
            className="mb-3"
            style={{
              fontFamily: 'Noto Sans JP, sans-serif',
              fontSize: 'clamp(15px, 0.5vw + 12px, 18px)',
              fontWeight: 500,
              lineHeight: 1.7,
              color: '#333333',
              whiteSpace: 'pre-line',
              letterSpacing: '0.02em',
            }}
          >
            {interview.message}
          </p>
        )}
        <div className="flex flex-col items-center gap-0.5">
          <span
            style={{
              fontFamily: 'Noto Sans JP, sans-serif',
              fontSize: '13px',
              color: '#e60012',
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}
          >
            {interview.category1}
          </span>
          <span
            className="inline-block border border-[#e60012] text-[#e60012] rounded-full"
            style={{
              fontFamily: 'Noto Sans JP, sans-serif',
              fontSize: isActive ? '15px' : '14px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              padding: isActive ? '6px 20px' : '5px 16px',
            }}
          >
            {interview.category2}
          </span>
        </div>
      </div>
    </div>
  );
}