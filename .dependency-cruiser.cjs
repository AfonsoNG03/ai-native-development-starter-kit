module.exports = {
  forbidden: [
    { name: "break-the-import-cycle", severity: "error", from: {}, to: { circular: true } },
    {
      name: "resolve-import-or-fix-workspace",
      severity: "error",
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: "keep-apps-independent",
      severity: "error",
      from: { path: "^apps/([^/]+)/" },
      to: { path: "^apps/", pathNot: "^apps/$1/" },
    },
    {
      name: "keep-packages-independent-of-apps",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    {
      name: "keep-domain-independent-of-adapters",
      severity: "error",
      from: { path: "^(apps|packages)/[^/]+/src/domain/" },
      to: {
        path: "^(apps|packages)/[^/]+/src/(adapters|features|infrastructure|ui|components|hooks|screens)/|(^|/)node_modules/(react|react-dom|react-native|expo)(/|$)",
      },
    },
    {
      name: "keep-feature-domain-independent-of-presentation",
      severity: "error",
      from: { path: "^(apps|packages)/[^/]+/src/features/[^/]+/domain/" },
      to: {
        path: [
          "^(apps|packages)/[^/]+/src/(adapters|infrastructure|ui|components|hooks|screens)/",
          "^(apps|packages)/[^/]+/src/features/[^/]+/(adapters|infrastructure|ui|components|hooks|screens)/",
          "(^|/)node_modules/(react|react-dom|react-native|expo)(/|$)",
        ],
      },
    },
    {
      name: "use-public-entry-between-packages",
      severity: "error",
      from: { path: "^packages/([^/]+)/" },
      to: { path: "^packages/", pathNot: ["^packages/$1/", "^packages/[^/]+/src/index\\.ts$"] },
    },
    {
      name: "use-public-package-entry",
      severity: "error",
      from: { path: "^apps/" },
      to: { path: "^packages/", pathNot: "^packages/[^/]+/src/index\\.ts$" },
    },
    {
      name: "compose-sibling-features-in-app",
      severity: "error",
      from: { path: "^apps/([^/]+)/src/features/([^/]+)/" },
      to: { path: "^apps/$1/src/features/", pathNot: "^apps/$1/src/features/$2/" },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "(^|/)(dist|build|coverage|node_modules/\\.cache|\\.next|\\.expo)(/|$)" },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "default"],
    },
  },
};
