import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SIDEBAR_TEST_CHILDREN_INDEX,
  SIDEBAR_TEST_NODES,
} from "@/lib/nav/lock/sidebar-test-data";
import {
  matchRowIdsForTopics,
  normalizeSearchQuery,
  searchVisibleMatchRows,
  searchVisibleRows,
} from "@/lib/nav/search-sidebar";

const childIndex = SIDEBAR_TEST_CHILDREN_INDEX;
const sectionRootId = "sec-conspect";

describe("search-sidebar", () => {
  it("normalizeSearchQuery trims and lowercases", () => {
    assert.equal(normalizeSearchQuery("  Foo Bar  "), "foo bar");
  });

  it("matchRowIdsForTopics filters by section and label", () => {
    const ids = matchRowIdsForTopics(SIDEBAR_TEST_NODES, "conspect", "solid");
    assert.ok(ids.has("grp-solid"));
    assert.equal(matchRowIdsForTopics(SIDEBAR_TEST_NODES, "interviews", "solid").size, 0);
  });

  it("searchVisibleMatchRows returns flat matches only", () => {
    const matchIds = matchRowIdsForTopics(SIDEBAR_TEST_NODES, "conspect", "html");
    const flat = searchVisibleMatchRows(childIndex, sectionRootId, matchIds);
    const withAncestors = searchVisibleRows(childIndex, sectionRootId, matchIds);
    assert.ok(flat.length > 0);
    assert.ok(withAncestors.length >= flat.length);
    assert.ok(flat.every((r) => matchIds.has(r.id)));
  });
});