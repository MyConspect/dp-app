import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { MouseEvent } from "react";
import {
  handleBranchRowClick,
  stickyTopsFromHeights,
} from "@/components/handbook/sidebar/sidebar-row-model";

function mockClick(
  modifiers: Partial<
    Pick<MouseEvent, "metaKey" | "ctrlKey" | "shiftKey" | "altKey">
  > = {},
): MouseEvent<HTMLAnchorElement> & { prevented: boolean } {
  let prevented = false;
  return {
    prevented,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    ...modifiers,
    preventDefault() {
      prevented = true;
      this.prevented = true;
    },
  } as MouseEvent<HTMLAnchorElement> & { prevented: boolean };
}

describe("stickyTopsFromHeights", () => {
  it("stacks each top from the heights above it", () => {
    const tops = stickyTopsFromHeights(
      ["a", "b", "c"],
      new Map([
        ["a", 40],
        ["b", 68],
        ["c", 96],
      ]),
      40,
    );
    assert.equal(tops.get("a"), 0);
    assert.equal(tops.get("b"), 40);
    assert.equal(tops.get("c"), 108);
  });

  it("uses the fallback height until a row is measured", () => {
    const tops = stickyTopsFromHeights(["a", "b"], new Map([["a", 52]]), 40);
    assert.equal(tops.get("a"), 0);
    assert.equal(tops.get("b"), 52);
  });
});

describe("handleBranchRowClick", () => {
  it("does nothing when modifier key held", () => {
    const e = mockClick({ metaKey: true });
    let toggled = false;
    handleBranchRowClick(
      e,
      () => {
        toggled = true;
      },
      "track-frontend",
      "sec-conspect",
      "/conspect/frontend",
      "/conspect/frontend",
    );
    assert.equal(toggled, false);
    assert.equal(e.prevented, false);
  });

  it("toggles when pathname equals href", () => {
    const e = mockClick();
    let toggled = false;
    handleBranchRowClick(
      e,
      () => {
        toggled = true;
      },
      "track-frontend",
      "sec-conspect",
      "/conspect/frontend",
      "/conspect/frontend",
    );
    assert.equal(toggled, true);
    assert.equal(e.prevented, true);
  });

  it("navigates when descendant is active (does not collapse)", () => {
    const e = mockClick();
    let toggled = false;
    handleBranchRowClick(
      e,
      () => {
        toggled = true;
      },
      "grp-design",
      "topic-wp",
      "/conspect/frontend/core/work-principles/design-principles",
      "/conspect/frontend/core/work-principles/design-principles/principle-10",
    );
    assert.equal(toggled, false);
    assert.equal(e.prevented, false);
  });

  it("does not intercept when navigating to different href", () => {
    const e = mockClick();
    let toggled = false;
    handleBranchRowClick(
      e,
      () => {
        toggled = true;
      },
      "track-frontend",
      "sec-conspect",
      "/conspect/frontend",
      "/conspect/frontend/core",
    );
    assert.equal(toggled, false);
    assert.equal(e.prevented, false);
  });
});