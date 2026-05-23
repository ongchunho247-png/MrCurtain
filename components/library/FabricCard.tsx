import type { FabricVariantFlat } from '@/types/fabric';
import { PRICE_TIER_COLORS, SAMPLE_STATUS_LABEL } from '@/lib/fabric-display';

type Props = {
  variant: FabricVariantFlat;
};

export function FabricCard({ variant }: Props) {
  const showSiblings = variant.sibling_count > 1;
  const MAX_SWATCHES = 5;
  const visibleSwatches = variant.sibling_swatches.slice(0, MAX_SWATCHES);
  const extraCount = variant.sibling_count - MAX_SWATCHES;

  return (
    <a
      href={`/fabric/${variant.fabric_code}`}
      className="group block rounded-2xl border border-stone-200 bg-white overflow-hidden hover:border-stone-400 hover:shadow-lg transition-all duration-200"
    >
      {/* Texture area — square */}
      <div className="relative aspect-square overflow-hidden">
        <TextureSwatch hex={variant.swatch_hex} surface={variant.surface} />

        {/* Price tier — top left */}
        <span
          className={[
            'absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide backdrop-blur-sm',
            PRICE_TIER_COLORS[variant.price_tier] ?? 'bg-white/80 text-stone-600',
          ].join(' ')}
        >
          {variant.price_tier}
        </span>

        {/* Sample status — top right */}
        <span
          className={[
            'absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide backdrop-blur-sm',
            variant.sample_status === 'available'
              ? 'bg-white/80 text-emerald-700'
              : variant.sample_status === 'limited'
                ? 'bg-white/80 text-amber-600'
                : 'bg-white/80 text-stone-400',
          ].join(' ')}
        >
          {SAMPLE_STATUS_LABEL[variant.sample_status] ?? variant.sample_status}
        </span>
      </div>

      {/* Card body */}
      <div className="p-4">
        {/* Collection + pattern name */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
            {variant.collection}
          </p>
          <h3 className="mt-0.5 text-sm font-semibold text-stone-900 leading-snug">
            {variant.pattern_name}
          </h3>
        </div>

        {/* Color swatch dot + color name */}
        <div className="mt-2 flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded-full border border-stone-200 shrink-0"
            style={{ backgroundColor: variant.swatch_hex }}
          />
          <span className="text-xs text-stone-600 truncate">{variant.color_name}</span>
        </div>

        {/* Surface · Use */}
        <p className="mt-1 text-xs text-stone-400 truncate">
          {variant.surface} · {variant.main_use}
        </p>

        {/* Design tags */}
        {variant.design_styles.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {variant.design_styles.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-[10px] text-stone-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Sibling swatches */}
        {showSiblings && (
          <div className="mt-3 flex items-center gap-1.5">
            {visibleSwatches.map((swatch) => (
              <span
                key={swatch.code}
                title={swatch.name}
                className={[
                  'h-4 w-4 rounded-full border transition-transform group-hover:scale-110',
                  swatch.code === variant.fabric_code
                    ? 'border-stone-600 ring-1 ring-stone-400 ring-offset-1'
                    : 'border-stone-200',
                ].join(' ')}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
            {extraCount > 0 && (
              <span className="text-[10px] text-stone-400 leading-none">
                +{extraCount}
              </span>
            )}
          </div>
        )}

        {/* CTA */}
        <p className="mt-4 text-xs font-medium text-stone-400 group-hover:text-stone-800 transition-colors">
          Xem hồ sơ vật liệu →
        </p>
      </div>
    </a>
  );
}

// Fabric-tinted gradient placeholder using swatch hex
function TextureSwatch({ hex, surface }: { hex: string; surface: string }) {
  return (
    <div
      className="w-full h-full flex items-end justify-start p-3"
      style={{
        background: `linear-gradient(145deg, ${hex}55 0%, ${hex}cc 60%, ${hex}ff 100%)`,
      }}
    >
      <span
        className="text-[9px] uppercase tracking-[0.2em] font-medium opacity-50"
        style={{ color: isLight(hex) ? '#1c1917' : '#fafaf9' }}
      >
        {surface}
      </span>
    </div>
  );
}

// Rough luminance check to pick readable text color over swatch bg
function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}
