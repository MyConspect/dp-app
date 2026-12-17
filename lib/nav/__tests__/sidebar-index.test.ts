import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  breadcrumbChain,
  findRowByHref,
  mainBreadcrumbChain,
  sidebarSearchTrailLabels,
} from "@/lib/nav/sidebar-index";
import { SIDEBAR_TEST_NODES } from "@/lib/nav/lock/sidebar-test-data";

describe("sidebar-index", () => {
  it("findRowByHref resolves fixture paths", () => {
    const row = findRowByHref(SIDEBAR_TEST_NODES, "/conspect");
    assert.ok(row);
    assert.equal(row.id, "sec-conspect");
  });

  it("breadcrumbChain walks parentId to root", () => {
    const chain = breadcrumbChain(
      SIDEBAR_TEST_NODES,
      "/conspect/frontend/core/work-principles/solid/srp",
    );
    assert.equal(chain[0]?.id, "sec-conspect");
    assert.equal(chain.at(-1)?.id, "concept:srp");
  });

  it("mainBreadcrumbChain keeps section hub single crumb", () => {
    const atHub = mainBreadcrumbChain(SIDEBAR_TEST_NODES, "/conspect");
    assert.equal(atHub.length, 1);
    assert.equal(atHub[0]?.id, "sec-conspect");
  });

  it("mainBreadcrumbChain omits step-0 on deeper paths", () => {
    const chain = mainBreadcrumbChain(
      SIDEBAR_TEST_NODES,
      "/conspect/frontend/core",
    );
    assert.ok(chain.every((r) => r.parentId !== null));
    assert.equal(chain[0]?.id, "track-frontend");
  });

  it("sidebarSearchTrailLabels lists ancestors without section root or hit", () => {
    const leaf = findRowByHref(
      SIDEBAR_TEST_NODES,
      "/conspect/frontend/core/work-principles/solid/srp",
    );
    assert.ok(leaf);
    const trail = sidebarSearchTrailLabels(SIDEBAR_TEST_NODES, leaf);
    assert.ok(trail.includes("Frontend"));
    assert.ok(!trail.includes("Conspect"));
    assert.ok(!trail.toLowerCase().includes("srp"));
  });
});