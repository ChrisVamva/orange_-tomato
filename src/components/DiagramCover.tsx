import type { DiagramCoverData } from '../content/diagramCovers';

interface DiagramCoverProps {
  data: DiagramCoverData;
  featured?: boolean;
  isDarkMode: boolean;
}

const DISPLAY = "'Space Grotesk', sans-serif";
const BODY = "'Inter', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

/** Block strip: outer blocks plain, middle blocks accent; replay bracket over the middle. */
function MechanismStrip({ data, isDarkMode }: { data: DiagramCoverData; isDarkMode: boolean }) {
  const mech = data.mechanism;
  if (!mech) return null;
  const outer = (mech.totalLayers - mech.middleLayers) / 2;
  const leftPct = (outer / mech.totalLayers) * 100;
  const widthPct = (mech.middleLayers / mech.totalLayers) * 100;
  const plain = isDarkMode ? 'bg-[#FAF6EE]/30' : 'bg-[#1a1512]/25';
  const bracketBorder = isDarkMode ? 'border-[#FAF6EE]' : 'border-[#1a1512]';
  return (
    <div aria-hidden="true" className="mt-3">
      <div className="flex">
        <div
          className="-mb-px border-t-2 border-x-2 pt-0.5 text-center"
          style={{ marginLeft: `${leftPct}%`, width: `${widthPct}%` }}
        >
          <span
            className={`border ${bracketBorder} px-1 font-mono text-[9px] leading-tight sm:text-[10px]`}
            style={{ fontFamily: MONO }}
          >
            {mech.bracketLabel}
          </span>
        </div>
      </div>
      <div className="flex gap-[2px]">
        {Array.from({ length: outer }, (_, i) => (
          <span key={`l${i}`} className={`h-4 flex-1 ${plain} sm:h-5`} />
        ))}
        {Array.from({ length: mech.middleLayers }, (_, i) => (
          <span key={`m${i}`} className="h-4 flex-1 bg-[#e8602b] sm:h-5" />
        ))}
        {Array.from({ length: outer }, (_, i) => (
          <span key={`r${i}`} className={`h-4 flex-1 ${plain} sm:h-5`} />
        ))}
      </div>
    </div>
  );
}

/**
 * Live-coded diagram cover (approved pilot layout G, type-led). Pure render of
 * DiagramCoverData; the same data drives the og WebP derivative in the run folder.
 * Visual text is aria-hidden behind the role="img" alt, mirroring the <img> contract.
 */
export const DiagramCover = ({ data, featured = false, isDarkMode }: DiagramCoverProps) => {
  const [hook] = data.stats;
  const mech = data.mechanism;
  // Mechanism stat bound by value prefix (e.g. "24 → ~48"), never by position.
  const mechIndex = mech ? data.stats.findIndex((s, i) => i > 0 && s.value.startsWith(`${mech.totalLayers} `)) : -1;
  const mechStat = mechIndex >= 0 ? data.stats[mechIndex] : undefined;
  const tailStats = data.stats.filter((_, i) => i !== 0 && i !== mechIndex);
  return (
    <span
      role="img"
      aria-label={data.alt}
      {...(featured ? { 'data-featured-lead': 'true' } : {})}
      className={`block border-b-2 ${isDarkMode ? 'border-orange-500' : 'border-black'}`}
    >
      <div
        aria-hidden="true"
        className={`flex w-full flex-col p-4 sm:p-5 ${
          featured ? '' : 'aspect-[16/10]'
        } ${isDarkMode ? 'bg-[#1a1512] text-[#FAF6EE]' : 'bg-[#FAF6EE] text-[#1a1512]'}`}
        style={{ fontFamily: BODY }}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            {data.kicker ? (
              <p
                className={`text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs ${isDarkMode ? 'text-[#8fd8e8]' : 'text-[#0e7490]'}`}
                style={{ fontFamily: MONO }}
              >
                {data.kicker}
              </p>
            ) : (
              <span />
            )}
            {data.annotator ? (
              <img src={data.annotator.src} alt="" className="h-10 w-auto shrink-0 sm:h-12" />
            ) : null}
          </div>

          {hook ? (
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 bg-[#e8602b] px-3 py-2 text-[#FAF6EE] sm:px-4">
              <span
                className={`${
                  hook.value.length > 20
                    ? 'text-2xl sm:text-3xl'
                    : !hook.value.includes(' ') && hook.value.length > 11
                      ? 'text-2xl sm:text-4xl'
                      : !hook.value.includes(' ') && hook.value.length > 9
                        ? 'text-3xl sm:text-4xl'
                        : `${featured ? 'text-6xl' : 'text-5xl'} sm:text-6xl`
                } font-black leading-none`}
                style={{ fontFamily: DISPLAY }}
              >
                {hook.value}
              </span>
              <span>
                <span className="block text-base font-bold leading-tight sm:text-lg">{hook.label}</span>
                {hook.sublabel ? (
                  <span className="block text-xs leading-tight sm:text-sm">{hook.sublabel}</span>
                ) : null}
              </span>
            </div>
          ) : null}

          <MechanismStrip data={data} isDarkMode={isDarkMode} />
          {mechStat ? (
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <span className="text-3xl font-black leading-none sm:text-4xl" style={{ fontFamily: DISPLAY }}>
                {mechStat.value}
              </span>
              <span className="text-xs font-bold sm:text-sm">{mechStat.label}</span>
            </div>
          ) : null}
        </div>

        <div className="mt-3 flex flex-1 flex-col">
          {tailStats.map((stat) => (
            <div
              key={stat.value}
              className={`${featured ? 'mt-2' : 'mt-1.5'} inline-flex flex-wrap items-baseline gap-x-2 border-2 ${
                featured ? 'px-3 py-2' : 'px-2 py-1'
              } ${isDarkMode ? 'border-[#FAF6EE]' : 'border-[#1a1512]'}`}
            >
              <span
                className={`${
                  featured
                    ? stat.value.length > 20
                      ? 'text-xl sm:text-2xl'
                      : 'text-3xl sm:text-4xl'
                    : stat.value.length > 20
                      ? 'text-base sm:text-lg'
                      : 'text-lg sm:text-xl'
                } font-black leading-none`}
                style={{ fontFamily: DISPLAY }}
              >
                {stat.value}
              </span>
              <span
                className={`font-bold leading-tight ${featured ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs'}`}
              >
                {stat.label}
              </span>
            </div>
          ))}
          {data.footnote ? (
            <p className={`mt-auto ${featured ? 'pt-2' : 'pt-1.5'} text-[9px] leading-tight opacity-80 sm:text-[10px]`}>{data.footnote}</p>
          ) : null}
        </div>
      </div>
    </span>
  );
};
