import type { SubjectSnapshot } from "./subject-snapshot-types";

export const SUBJECT_SNAPSHOT: SubjectSnapshot[] = [
  {
    slug: "core",
    title: "Core",
    track: "frontend",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "platform",
        title: "Platform",
      },
      {
        id: "accessibility",
        title: "Accessibility",
      },
      {
        id: "security",
        title: "Security",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "html",
    title: "HTML",
    track: "frontend",
    clusters: [
      {
        id: "reference",
        title: "Reference",
      },
      {
        id: "core",
        title: "Core",
      },
      {
        id: "document",
        title: "Document",
      },
      {
        id: "browser",
        title: "Browser",
      },
      {
        id: "additional",
        title: "Additional",
      },
      {
        id: "ref-elements",
        title: "Elements",
      },
      {
        id: "ref-attributes",
        title: "Attributes",
      },
      {
        id: "ref-global-attributes",
        title: "Global attributes",
      },
      {
        id: "ref-attributes-by-element",
        title: "Attributes by element",
      },
      {
        id: "ref-attribute-values",
        title: "Attribute values",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "css",
    title: "CSS",
    track: "frontend",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "layout",
        title: "Layout",
      },
      {
        id: "additional",
        title: "Additional",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "javascript",
    title: "JavaScript",
    track: "frontend",
    // JS topic tree: hub clusters + children via `navParentSlug` (ported from `main:lib/catalog/index.ts`).
    clusters: [
      { id: "js-core-hub", title: "Core" },
      { id: "js-core", title: "Language", navParentSlug: "js-core-hub" },
      { id: "js-variables", title: "Variables", navParentSlug: "js-core-hub" },
      {
        id: "js-data-types",
        title: "Data Types",
        navParentSlug: "js-core-hub",
      },
      {
        id: "js-data-structures",
        title: "Data Structures",
        navParentSlug: "js-core-hub",
      },
      { id: "js-operators", title: "Operators", navParentSlug: "js-core-hub" },
      { id: "js-loops", title: "Loops", navParentSlug: "js-core-hub" },
      {
        id: "js-destructuring",
        title: "Destructuring",
        navParentSlug: "js-core-hub",
      },
      { id: "js-array", title: "Arrays", navParentSlug: "js-core-hub" },
      { id: "js-functions", title: "Functions", navParentSlug: "js-core-hub" },
      { id: "js-closures", title: "Closures", navParentSlug: "js-core-hub" },
      { id: "js-objects", title: "Objects", navParentSlug: "js-core-hub" },
      { id: "js-classes", title: "Classes", navParentSlug: "js-core-hub" },
      { id: "js-browser", title: "Browser" },
      {
        id: "js-browser-document",
        title: "Document",
        navParentSlug: "js-browser",
      },
      { id: "js-events", title: "Events", navParentSlug: "js-browser" },
      {
        id: "js-browser-windows",
        title: "Windows & frames",
        navParentSlug: "js-browser",
      },
      {
        id: "js-browser-files",
        title: "Files & binary",
        navParentSlug: "js-browser",
      },
      {
        id: "js-browser-network",
        title: "Network",
        navParentSlug: "js-browser",
      },
      {
        id: "js-browser-animation",
        title: "Animation",
        navParentSlug: "js-browser",
      },
      {
        id: "js-web-components",
        title: "Web Components",
        navParentSlug: "js-browser",
      },
      {
        id: "js-browser-extra",
        title: "More browser APIs",
        navParentSlug: "js-browser",
      },
      { id: "js-async-event-loop", title: "Event Loop" },
      { id: "js-async-callbacks", title: "Callbacks" },
      { id: "js-async-promises", title: "Promises" },
      { id: "js-async-await", title: "Async / Await" },
      { id: "js-async-apis", title: "Async APIs" },
      { id: "js-modules", title: "Modules" },
      {
        id: "js-modules-overview",
        title: "Modules overview",
        navParentSlug: "js-modules",
      },
      {
        id: "js-import-export",
        title: "Export and Import",
        navParentSlug: "js-modules",
      },
      {
        id: "js-dynamic-import",
        title: "Dynamic imports",
        navParentSlug: "js-modules",
      },
      { id: "js-extra", title: "Intl API" },
      { id: "interview", title: "Interview" },
    ],
  },
  {
    slug: "typescript",
    title: "TypeScript",
    track: "frontend",
    // Order matches https://www.typescriptlang.org/docs/handbook/intro.html (handbook → Reference last).
    clusters: [
      {
        id: "basics",
        title: "The Basics",
      },
      {
        id: "compiler-fundamentals",
        title: "Compiler fundamentals",
      },
      {
        id: "types",
        title: "Everyday Types",
      },
      {
        id: "types-values",
        title: "Values",
        navParentSlug: "types",
      },
      {
        id: "types-shapes",
        title: "Object shapes",
        navParentSlug: "types",
      },
      {
        id: "types-combining",
        title: "Combining types",
        navParentSlug: "types",
      },
      {
        id: "types-safety",
        title: "Type safety",
        navParentSlug: "types",
      },
      {
        id: "types-code",
        title: "Types in code",
        navParentSlug: "types",
      },
      {
        id: "narrowing-types",
        title: "Narrowing",
      },
      {
        id: "functions",
        title: "More on Functions",
      },
      {
        id: "object-types",
        title: "Object Types",
      },
      {
        id: "type-manipulation",
        title: "Type Manipulation",
      },
      {
        id: "classes",
        title: "Classes",
      },
      {
        id: "modules",
        title: "Modules",
      },
      {
        id: "api-contracts",
        title: "API contracts",
      },
      {
        id: "reference",
        title: "Reference",
      },
      {
        id: "utility-types",
        title: "Utility Types",
        navParentSlug: "reference",
      },
      {
        id: "utility-object",
        title: "Object utilities",
        navParentSlug: "utility-types",
      },
      {
        id: "utility-union-function",
        title: "Unions & functions",
        navParentSlug: "utility-types",
      },
      {
        id: "cheat-sheets",
        title: "Cheat Sheets",
        navParentSlug: "reference",
      },
      {
        id: "decorators",
        title: "Decorators",
        navParentSlug: "reference",
      },
      {
        id: "declaration-merging",
        title: "Declaration Merging",
        navParentSlug: "reference",
      },
      {
        id: "enums",
        title: "Enums",
        navParentSlug: "reference",
      },
      {
        id: "iterators",
        title: "Iterators and Generators",
        navParentSlug: "reference",
      },
      {
        id: "jsx",
        title: "JSX",
        navParentSlug: "reference",
      },
      {
        id: "mixins",
        title: "Mixins",
        navParentSlug: "reference",
      },
      {
        id: "namespaces",
        title: "Namespaces",
        navParentSlug: "reference",
      },
      {
        id: "namespaces-modules",
        title: "Namespaces and Modules",
        navParentSlug: "reference",
      },
      {
        id: "symbols",
        title: "Symbols",
        navParentSlug: "reference",
      },
      {
        id: "triple-slash",
        title: "Triple-Slash Directives",
        navParentSlug: "reference",
      },
      {
        id: "type-compatibility",
        title: "Type Compatibility",
        navParentSlug: "reference",
      },
      {
        id: "type-inference",
        title: "Type Inference",
        navParentSlug: "reference",
      },
      {
        id: "variable-declaration",
        title: "Variable Declaration",
        navParentSlug: "reference",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "react",
    title: "React",
    track: "frontend",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "hooks",
        title: "Hooks",
      },
      {
        id: "components",
        title: "Components",
      },
      {
        id: "apis",
        title: "APIs",
      },
      {
        id: "rsc",
        title: "React Server Components",
      },
      {
        id: "react-19",
        title: "React 19",
      },
      {
        id: "architecture",
        title: "Architecture",
      },
      {
        id: "ecosystem",
        title: "Ecosystem",
      },
      {
        id: "other",
        title: "Other",
      },
      {
        id: "advanced",
        title: "Advanced",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "nextjs",
    title: "Next.js",
    track: "frontend",
    clusters: [
      {
        id: "core",
        title: "Core",
        hubLayout: "sectioned",
      },
      {
        id: "rendering",
        title: "Rendering",
        hubLayout: "sectioned",
      },
      {
        id: "data",
        title: "Data",
        hubLayout: "sectioned",
      },
      {
        id: "routing",
        title: "Routing",
        hubLayout: "sectioned",
      },
      {
        id: "a11y-seo",
        title: "Accessibility, SEO & metadata",
        hubLayout: "sectioned",
      },
      {
        id: "optimizations",
        title: "Optimizations",
        hubLayout: "sectioned",
      },
      {
        id: "platform",
        title: "Platform",
        hubLayout: "sectioned",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "web-api",
    title: "Web APIs",
    track: "frontend",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "protocols",
        title: "Protocols",
      },
      {
        id: "apps",
        title: "Apps",
        hubLayout: "sectioned",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "vue",
    title: "Vue",
    track: "frontend",
    hubLayout: "sectioned",
    markdownBasename: "4_vue",
    clusters: [
      { id: "core", title: "Core", hubLayout: "sectioned" },
      { id: "vue-ssr", title: "SSR", hubLayout: "sectioned" },
      { id: "ecosystem", title: "Ecosystem", hubLayout: "sectioned" },
      { id: "interview", title: "Interview" },
    ],
  },
  {
    slug: "nuxt",
    title: "Nuxt",
    track: "frontend",
    hubLayout: "sectioned",
    markdownBasename: "4_nuxt",
    clusters: [
      { id: "core", title: "Core", hubLayout: "sectioned" },
      { id: "data", title: "Data", hubLayout: "sectioned" },
      { id: "additional", title: "Additional", hubLayout: "sectioned" },
      { id: "interview", title: "Interview" },
    ],
  },
  {
    slug: "angular",
    title: "Angular",
    track: "frontend",
    hubLayout: "sectioned",
    markdownBasename: "4_angular",
    clusters: [
      { id: "core", title: "Core" },
      { id: "platform", title: "Platform" },
      { id: "ecosystem", title: "Ecosystem" },
      { id: "interview", title: "Interview" },
    ],
  },
  {
    slug: "nodejs",
    title: "Node.js",
    track: "backend",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
        hubLayout: "sectioned",
      },
      {
        id: "modules",
        title: "Modules",
        hubLayout: "sectioned",
      },
      {
        id: "http",
        title: "HTTP",
        hubLayout: "sectioned",
      },
      {
        id: "additional",
        title: "Additional",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "go",
    title: "Go",
    track: "backend",
    clusters: [
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "databases",
    title: "Databases",
    track: "databases",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "sql",
        title: "SQL",
        hubLayout: "sectioned",
      },
      {
        id: "nosql",
        title: "NoSQL",
      },
      {
        id: "orm",
        title: "ORM",
        hubLayout: "sectioned",
      },
      {
        id: "additional",
        title: "Additional",
        hubLayout: "sectioned",
      },
    ],
  },
  {
    slug: "sql",
    title: "SQL",
    track: "databases",
    clusters: [
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "message-broker",
    title: "Message broker",
    track: "advanced",
    markdownBasename: "12_message_broker_core",
    clusters: [
      {
        id: "brokers",
        title: "Brokers",
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud services",
    track: "advanced",
    markdownBasename: "16_cloud_core",
    clusters: [
      {
        id: "providers",
        title: "Providers",
      },
    ],
  },
  {
    slug: "git",
    title: "Git",
    track: "other",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "branching",
        title: "Branching",
        hubLayout: "sectioned",
      },
      {
        id: "team",
        title: "Team",
        hubLayout: "sectioned",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "intro",
    title: "Intro",
    track: "computer-science",
    markdownBasename: "7_special_cs",
    clusters: [],
  },
  {
    slug: "data-structures",
    title: "Data Structures",
    track: "computer-science",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "linear",
        title: "Linear",
      },
      {
        id: "trees",
        title: "Trees & graphs",
      },
      {
        id: "advanced",
        title: "Hash & heap",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "algorithms",
    title: "Algorithms",
    track: "computer-science",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "intro",
        title: "Intro",
      },
      {
        id: "big-o",
        title: "Big O",
      },
      {
        id: "patterns",
        title: "Patterns",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "system-design",
    title: "System design",
    track: "computer-science",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
        hubLayout: "sectioned",
      },
      {
        id: "architecture",
        title: "Architecture",
        hubLayout: "sectioned",
      },
      {
        id: "principles",
        title: "Principles",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing",
    track: "testing",
    clusters: [
      {
        id: "fundamentals",
        title: "Fundamentals",
      },
      {
        id: "layers",
        title: "Layers",
      },
      {
        id: "practices",
        title: "Practices",
      },
      {
        id: "tooling",
        title: "Tooling",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "build",
    title: "Build & CI",
    track: "other",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "delivery",
        title: "Delivery",
      },
      {
        id: "interview",
        title: "Interview",
      },
    ],
  },
  {
    slug: "workflow",
    title: "Workflow",
    track: "ai",
    markdownBasename: "0_ai",
    clusters: [],
  },
  {
    slug: "engineering",
    title: "Engineering",
    track: "ai",
    markdownBasename: "0_ai_engineering",
    clusters: [],
  },
  {
    slug: "cursor",
    title: "Cursor",
    track: "ai",
    hubLayout: "sectioned",
    clusters: [
      {
        id: "core",
        title: "Core",
      },
      {
        id: "skills",
        title: "Skills",
      },
      {
        id: "rules",
        title: "Rules",
      },
      {
        id: "plugins",
        title: "Plugins",
      },
      {
        id: "subagents",
        title: "Subagents",
      },
      {
        id: "hooks",
        title: "Hooks",
      },
      {
        id: "slash",
        title: "Slash commands",
      },
      {
        id: "questions",
        title: "Questions",
      },
    ],
  },
  {
    slug: "sdlc",
    title: "SDLC",
    track: "ai",
    hubLayout: "sectioned",
    clusters: [{ id: "lifecycle", title: "Lifecycle" }],
  },
  {
    slug: "engineering-fullstack",
    title: "Full-stack role",
    track: "other",
    clusters: [],
  },
  {
    slug: "python",
    title: "Python",
    track: "other",
    clusters: [],
  },
];
