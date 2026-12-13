const SKELETON_COLUMNS = 3;
const LINES_PER_COLUMN = 14;

export function HandbookSectionedHubSkeleton({
  columnCount = SKELETON_COLUMNS,
}: {
  columnCount?: number;
}) {
  const cols = Math.max(1, Math.min(columnCount, SKELETON_COLUMNS));

  return (
    <div
      className="handbook-hub-skeleton not-prose animate-pulse pointer-events-none select-none"
      aria-hidden
    >
      <div className="flex flex-wrap items-start gap-0">
        {Array.from({ length: cols }, (_, col) => (
          <div
            key={col}
            className="flex w-[var(--handbook-hub-column-width,320px)] max-w-full flex-col gap-1"
          >
            <div className="mb-1 h-6 w-2/5 rounded bg-surface-muted" />
            {Array.from({ length: LINES_PER_COLUMN }, (__, row) => (
              <div
                key={row}
                className="h-4 rounded bg-surface-muted"
                style={{
                  width: `${55 + ((col * 7 + row * 11) % 38)}%`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}