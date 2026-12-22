import { useScrollReveal } from '@/hooks/useScrollReveal';
import SideDecorations from '@/components/feature/SideDecorations';

/* u-wordwrap — 参考サイトと同じ単語単位改行制御 */
function W(text: string) {
  return (
    <span className="u-wordwrap" style={{ display: 'inline-block' }}>
      {text}
    </span>
  );
}

export default function MessageSection() {
  const ref = useScrollReveal<HTMLElement>(0.12, 0);

  return (
    <section
      id="message"
      ref={ref}
      className="p-sec-message relative bg-[#f2f3f5]"
    >
      <div className="relative" style={{ paddingTop: '96px', paddingBottom: '96px' }}>
        {/* 両サイド装飾円 */}
        <SideDecorations variant="navy" pattern={0} />

        {/* テキストコンテンツ */}
        <div
          className="js-in-view relative z-10 mx-auto px-6 lg:px-10 space-y-[1.6em] bg-[#f2f3f5]"
          style={{ maxWidth: '940px' }}
        >
          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('私たちは、')}{W('日産グループの')}{W('一員として、')}{W('クルマの')}{W('心臓である')}{W('エンジンと')}{W('トランスミッションを、')}{W('世界中に')}{W('送り届けています。')}
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('「安全に、')}{W('確かに走る」')}{W('という')}{W('当たり前を')}{W('支え、')}{W('価値を')}{W('創造する。')}{W('それが、')}{W('私たちの')}{W('ミッションです。')}
            </strong>
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('簡単な')}{W('道のりではないからこそ、')}{W('工場の')}{W('生産現場から、')}{W('経理や')}{W('調達のような')}{W('オフィスの')}{W('仕事まで、')}{W('それぞれの')}{W('持ち場で')}{W('主体的に')}{W('動く')}
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('「あなたの')}{W('存在」')}
            </strong>
            {W('が')}{W('必要です。')}
          </p>

          <p
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: 'clamp(17px, 1.0vw + 13px, 24px)',
              fontWeight: 400,
              lineHeight: 2.0,
              letterSpacing: '0.04em',
              color: '#333333',
            }}
          >
            {W('愛知機械工業で、')}{W('あなたの')}{W('手から、')}
            <strong style={{ color: '#00205B', fontWeight: 700 }}>
              {W('世界の')}{W('「走る」を')}{W('支える')}{W('経験を')}{W('してみませんか？')}
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}