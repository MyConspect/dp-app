import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  breadcrumbChain,
  findRowByHref,
} from "@/lib/nav/sidebar-index";
import {
  SIDEBAR_TEST_CHILDREN_INDEX,
  SIDEBAR_TEST_NODES,
} from "@/lib/nav/lock/sidebar-test-data";
import type { SidebarRow } from "@/lib/nav/types";
import {
  collectVisibleSidebarRows,
  expandedIdsFromChain,
  removeExpandedBranch,
  stickyPathIndexFromChain,
} from "@/lib/nav/sidebar-tree";

const childIndex = SIDEBAR_TEST_CHILDREN_INDEX;
const SRP_HREF = "/conspect/frontend/core/work-principles/solid/srp";

describe("sidebar-tree", () => {
  it("expandedIdsFromChain includes branch rows on path", () => {
    const chain = breadcrumbChain(SIDEBAR_TEST_NODES, SRP_HREF);
    assert.ok(chain.length > 0);
    const expanded = expandedIdsFromChain(chain, childIndex);
    assert.ok(expanded.has("track-frontend"));
    assert.ok(expanded.has("grp-solid"));
  });

  it("collectVisibleSidebarRows respects expanded set", () => {
    const sectionRootId = "sec-conspect";
    const collapsed: SidebarRow[] = [];
    collectVisibleSidebarRows(childIndex, sectionRootId, new Set(), collapsed);
    assert.ok(collapsed.every((r) => r.step === 1));

    const leaf = findRowByHref(SIDEBAR_TEST_NODES, SRP_HREF);
    assert.ok(leaf);
    const chain = breadcrumbChain(SIDEBAR_TEST_NODES, SRP_HREF);
    const expanded = expandedIdsFromChain(chain, childIndex);
    const visible: SidebarRow[] = [];
    collectVisibleSidebarRows(
      childIndex,
      sectionRootId,
      expanded,
      visible,
    );
    assert.ok(visible.some((r) => r.id === "concept:srp"));
  });

  it("removeExpandedBranch clears descendants", () => {
    const expanded = new Set(["track-frontend", "subj-core", "topic-wp"]);
    removeExpandedBranch(expanded, childIndex, "track-frontend");
    assert.equal(expanded.has("track-frontend"), false);
    assert.equal(expanded.has("subj-core"), false);
    assert.equal(expanded.has("topic-wp"), false);
  });

  it("stickyPathIndexFromChain skips section root", () => {
    const chain = breadcrumbChain(
      SIDEBAR_TEST_NODES,
      "/conspect/frontend/core",
    );
    const sticky = stickyPathIndexFromChain(chain, "sec-conspect");
    assert.equal(sticky.has("sec-conspect"), false);
    assert.equal(sticky.get("track-frontend"), 0);
    assert.equal(sticky.get("subj-core"), 1);
  });
});