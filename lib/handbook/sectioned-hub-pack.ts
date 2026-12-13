const UNIT_SELECTOR = ":scope > .handbook-hub-wrap-unit";
const PART_CLASS = "handbook-hub-part";
const COLUMN_CLASS = "handbook-hub-column";
const SUBJECT_START_CLASS = "handbook-hub-wrap-unit--subject-start";

/** Matches subject `h2` block margin when a new section starts mid-column. */
const SUBJECT_SECTION_BREAK_PX = 12;

/** Extra per-row budget vs measure (line box / gap rounding). */
const UNIT_HEIGHT_FUDGE_PX = 2;

const CLIP_TOLERANCE_PX = 2;

const MAX_CLIP_FIX_ROUNDS = 800;

/** Legacy band nodes from earlier layout passes. */
const LEGACY_BAND_CLASS = "handbook-hub-band";

export function collectHubWrapUnits(article: HTMLElement): HTMLElement[] {
  const packed = article.querySelectorAll<HTMLElement>(
    `.${PART_CLASS} .handbook-hub-wrap-unit, .${LEGACY_BAND_CLASS} .handbook-hub-wrap-unit`,
  );
  if (packed.length > 0) {
    return [...packed];
  }
  return [...article.querySelectorAll<HTMLElement>(UNIT_SELECTOR)];
}

/** Measure in a hidden column flex shell (matches packed layout width). */
function measureUnitHeights(
  article: HTMLElement,
  units: readonly HTMLElement[],
): number[] {
  const probePart = document.createElement("div");
  probePart.className = PART_CLASS;
  const probeCol = document.createElement("div");
  probeCol.className = COLUMN_CLASS;
  probePart.appendChild(probeCol);
  probePart.style.cssText =
    "position:absolute;left:-99999px;top:0;width:max-content;visibility:hidden;pointer-events:none;max-height:none;overflow:visible";

  article.classList.add("handbook-hub-measure");
  article.appendChild(probePart);

  const heights: number[] = [];
  for (const unit of units) {
    probeCol.appendChild(unit);
    heights.push(unit.offsetHeight + UNIT_HEIGHT_FUDGE_PX);
    unit.remove();
  }

  probePart.remove();
  article.classList.remove("handbook-hub-measure");

  return heights;
}

function ensureColumn(part: HTMLElement, index: number): HTMLElement {
  const cols = part.querySelectorAll<HTMLElement>(`.${COLUMN_CLASS}`);
  if (cols[index]) {
    return cols[index];
  }
  const colEl = document.createElement("div");
  colEl.className = COLUMN_CLASS;
  part.appendChild(colEl);
  return colEl;
}

function isColumnOverflowing(col: HTMLElement): boolean {
  if (col.childElementCount === 0) {
    return false;
  }
  if (getComputedStyle(col).maxHeight === "none") {
    return false;
  }
  return col.scrollHeight > col.clientHeight + CLIP_TOLERANCE_PX;
}

/** Move clipped rows to the next column or into `carry` for the next part. */
function rebalancePartClipping(
  part: HTMLElement,
  maxCols: number,
): HTMLElement[] {
  const carry: HTMLElement[] = [];
  let rounds = 0;

  while (rounds++ < MAX_CLIP_FIX_ROUNDS) {
    let moved = false;
    const columns = part.querySelectorAll<HTMLElement>(`.${COLUMN_CLASS}`);

    for (let c = 0; c < columns.length; c++) {
      const col = columns[c];
      while (isColumnOverflowing(col) && col.lastElementChild instanceof HTMLElement) {
        const unit = col.lastElementChild;
        unit.remove();
        if (c + 1 < maxCols) {
          const nextCol = ensureColumn(part, c + 1);
          nextCol.insertBefore(unit, nextCol.firstChild);
        } else {
          carry.unshift(unit);
        }
        moved = true;
      }
    }

    if (!moved) {
      break;
    }
  }

  return carry;
}

function firstWrapUnitInPart(part: HTMLElement): HTMLElement | null {
  return part.querySelector(`.${COLUMN_CLASS} .handbook-hub-wrap-unit`);
}

/** Pull units from the next part up while columns have real room (fixes early part breaks). */
function tightenPackedParts(article: HTMLElement, maxCols: number): void {
  let parts = [...article.querySelectorAll<HTMLElement>(`.${PART_CLASS}`)];
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    let nextPart = parts[i + 1];
    let guard = 0;

    while (nextPart && guard++ < MAX_CLIP_FIX_ROUNDS) {
      const unit = firstWrapUnitInPart(nextPart);
      if (!unit) {
        nextPart.remove();
        parts = [...article.querySelectorAll<HTMLElement>(`.${PART_CLASS}`)];
        nextPart = parts[i + 1];
        continue;
      }

      let placed = false;
      for (let c = 0; c < maxCols; c++) {
        const col = ensureColumn(part, c);
        col.appendChild(unit);
        if (!isColumnOverflowing(col)) {
          placed = true;
          break;
        }
        unit.remove();
      }

      if (!placed) {
        break;
      }
    }
  }
}

function collectPartUnitIndices(
  part: HTMLElement,
  units: readonly HTMLElement[],
): number[] {
  const indices: number[] = [];
  part.querySelectorAll(`.${COLUMN_CLASS} .handbook-hub-wrap-unit`).forEach((node) => {
    if (node instanceof HTMLElement) {
      const idx = units.indexOf(node);
      if (idx >= 0) {
        indices.push(idx);
      }
    }
  });
  return indices;
}

function renderPartColumns(part: HTMLElement, cols: HTMLElement[][]): void {
  part.replaceChildren();
  for (const colUnits of cols) {
    if (colUnits.length === 0) {
      continue;
    }
    const colEl = document.createElement("div");
    colEl.className = COLUMN_CLASS;
    for (const unit of colUnits) {
      colEl.appendChild(unit);
    }
    part.appendChild(colEl);
  }
}

/** Column-first again after clip/tighten (fill col 0, then 1, …). */
function repackPartsSequential(
  article: HTMLElement,
  units: HTMLElement[],
  heights: number[],
  maxCols: number,
  partHeight: number,
  unitGapPx: number,
): void {
  for (const part of article.querySelectorAll<HTMLElement>(`.${PART_CLASS}`)) {
    const partIndices = collectPartUnitIndices(part, units);
    if (partIndices.length === 0) {
      continue;
    }
    const cols = assignSequentialColumns(
      units,
      heights,
      partIndices,
      maxCols,
      partHeight,
      unitGapPx,
    );
    renderPartColumns(part, cols);
  }
}

function removeEmptyColumns(article: HTMLElement): void {
  article.querySelectorAll<HTMLElement>(`.${PART_CLASS}`).forEach((part) => {
    part.querySelectorAll(`.${COLUMN_CLASS}`).forEach((col) => {
      if (col.childElementCount === 0) {
        col.remove();
      }
    });
  });
}

function fixPackedClipping(article: HTMLElement, maxCols: number): void {
  const parts = [...article.querySelectorAll<HTMLElement>(`.${PART_CLASS}`)];
  let carry: HTMLElement[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];

    if (carry.length > 0) {
      const col0 = ensureColumn(part, 0);
      for (let j = carry.length - 1; j >= 0; j--) {
        col0.insertBefore(carry[j], col0.firstChild);
      }
      carry = [];
    }

    carry = rebalancePartClipping(part, maxCols);
  }

  let guard = 0;
  while (carry.length > 0 && guard++ < 200) {
    const part = document.createElement("div");
    part.className = PART_CLASS;
    part.dataset.hubPart = "true";
    article.appendChild(part);
    const col0 = ensureColumn(part, 0);
    for (let j = carry.length - 1; j >= 0; j--) {
      col0.insertBefore(carry[j], col0.firstChild);
    }
    carry = rebalancePartClipping(part, maxCols);
  }
}

function blockHeightForPartUnit(
  units: HTMLElement[],
  heights: number[],
  unitIndex: number,
  hasPriorInPart: boolean,
  unitGapPx: number,
): number {
  const gap = hasPriorInPart ? unitGapPx : 0;
  const subjectBreak =
    hasPriorInPart && units[unitIndex].classList.contains(SUBJECT_START_CLASS)
      ? SUBJECT_SECTION_BREAK_PX
      : 0;
  return gap + subjectBreak + heights[unitIndex];
}

function assignSequentialColumns(
  units: HTMLElement[],
  heights: number[],
  partIndices: readonly number[],
  maxCols: number,
  partHeight: number,
  unitGapPx: number,
): HTMLElement[][] {
  const cols: HTMLElement[][] = Array.from({ length: maxCols }, () => []);
  const colHeights = new Array<number>(maxCols).fill(0);
  let col = 0;

  for (const unitIndex of partIndices) {
    const unit = units[unitIndex];
    let placed = false;

    while (!placed && col < maxCols) {
      const hasPriorInCol = cols[col].length > 0;
      const blockH = blockHeightForPartUnit(
        units,
        heights,
        unitIndex,
        hasPriorInCol,
        unitGapPx,
      );

      if (colHeights[col] + blockH <= partHeight + 1) {
        cols[col].push(unit);
        colHeights[col] += blockH;
        placed = true;
      } else {
        col += 1;
      }
    }

    if (!placed) {
      const lastCol = maxCols - 1;
      cols[lastCol].push(unit);
    }
  }

  return cols;
}

/** Parts capped at partHeight; fill column 0, then 1, … only as each column is full. */
export function packSectionedHubArticle(
  article: HTMLElement,
  options: {
    partWidth: number;
    visualPartHeight: number;
    columnMaxHeight: number;
    maxCols: number;
    columnWidth: number;
    unitGapPx: number;
    partGapPx: number;
  },
): void {
  const units = collectHubWrapUnits(article);
  if (units.length === 0) {
    return;
  }

  const {
    partWidth,
    visualPartHeight,
    columnMaxHeight,
    maxCols,
    unitGapPx,
    partGapPx,
  } = options;

  const partHeight = columnMaxHeight;

  for (const unit of units) {
    article.appendChild(unit);
  }
  article
    .querySelectorAll(`.${PART_CLASS}, .${LEGACY_BAND_CLASS}`)
    .forEach((node) => node.remove());

  const heights = measureUnitHeights(article, units);

  type PartPlan = { cols: HTMLElement[][] };
  const parts: PartPlan[] = [];
  let index = 0;

  while (index < units.length) {
    const partIndices: number[] = [];
    const colHeights = new Array<number>(maxCols).fill(0);
    let col = 0;
    const partStart = index;

    while (index < units.length) {
      const unit = units[index];
      const unitH = heights[index] ?? unit.offsetHeight + UNIT_HEIGHT_FUDGE_PX;
      let placed = false;

      while (!placed) {
        const gapBefore = colHeights[col] > 0 ? unitGapPx : 0;
        const subjectBreak =
          colHeights[col] > 0 && unit.classList.contains(SUBJECT_START_CLASS)
            ? SUBJECT_SECTION_BREAK_PX
            : 0;
        const blockH = gapBefore + subjectBreak + unitH;

        if (colHeights[col] + blockH <= partHeight + 1) {
          partIndices.push(index);
          colHeights[col] += blockH;
          index += 1;
          placed = true;
        } else {
          col += 1;
          if (col >= maxCols) {
            break;
          }
        }
      }

      if (!placed) {
        break;
      }
    }

    if (index === partStart) {
      partIndices.push(index);
      index += 1;
    }

    const cols = assignSequentialColumns(
      units,
      heights,
      partIndices,
      maxCols,
      partHeight,
      unitGapPx,
    );
    parts.push({ cols });
  }

  const fragment = document.createDocumentFragment();
  for (const { cols } of parts) {
    const part = document.createElement("div");
    part.className = PART_CLASS;
    part.dataset.hubPart = "true";
    for (const colUnits of cols) {
      if (colUnits.length === 0) {
        continue;
      }
      const colEl = document.createElement("div");
      colEl.className = COLUMN_CLASS;
      for (const unit of colUnits) {
        colEl.appendChild(unit);
      }
      part.appendChild(colEl);
    }
    if (part.childElementCount > 0) {
      fragment.appendChild(part);
    }
  }

  article.replaceChildren(fragment);
  article.classList.add("handbook-hub-sectioned--packed");
  article.style.setProperty("--handbook-hub-part-gap", `${partGapPx}px`);
  article.style.setProperty("--handbook-hub-part-width", `${partWidth}px`);
  article.style.setProperty("--handbook-hub-part-height", `${visualPartHeight}px`);
  article.style.setProperty(
    "--handbook-hub-column-max-height",
    `${columnMaxHeight}px`,
  );

  fixPackedClipping(article, maxCols);
  tightenPackedParts(article, maxCols);
  fixPackedClipping(article, maxCols);
  repackPartsSequential(article, units, heights, maxCols, partHeight, unitGapPx);
  fixPackedClipping(article, maxCols);
  removeEmptyColumns(article);
}

export function unpackSectionedHubArticle(article: HTMLElement): void {
  const units = collectHubWrapUnits(article);
  for (const unit of units) {
    article.appendChild(unit);
  }
  article
    .querySelectorAll(`.${PART_CLASS}, .${LEGACY_BAND_CLASS}`)
    .forEach((node) => node.remove());
  article.classList.remove("handbook-hub-sectioned--packed");
  article.style.removeProperty("--handbook-hub-part-gap");
  article.style.removeProperty("--handbook-hub-part-width");
  article.style.removeProperty("--handbook-hub-part-height");
  article.style.removeProperty("--handbook-hub-column-max-height");
}