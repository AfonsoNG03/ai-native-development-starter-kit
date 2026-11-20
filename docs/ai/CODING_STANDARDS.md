# Coding standards

## Language and intent

Use English for identifiers, source, test names, fixtures, tool output, internal documentation, ADRs and instructions. The starter's sample copy is English. Generated products may use the requested languages for user-facing copy, locale resources and associated acceptance data. Language and naming quality are reviewed by people and agents.

Write application source without comments. This covers inline and multiline explanations, TODOs, FIXMEs and JSDoc. Give operations precise names, make invariants visible in types and interfaces, divide functions by responsibility and cover edge cases with tests. Put architectural reasoning in an ADR, feature brief or handbook page. Track unfinished work in the brief or issue tracker.

## Required technical exceptions

Preserve a legally required header, compiler/tool directive, generated-file marker, framework annotation or formal integration requirement when removing it would change behavior, violate licensing or break the tool. Minimize its scope, verify the requirement with its owner or upstream documentation and explain the reason outside the source.

`npm run comments` uses Babel's parser to locate actual comments in project-owned JavaScript and TypeScript, including JSX, TSX, declarations, tests and tooling. It inspects syntax independently of the comment's author. Strings, URL literals, regular expressions, JSX text and template content retain their meaning. Dependencies and conventional build output are excluded. A handwritten `@generated` marker by itself grants no exemption. [Babel parser](https://babeljs.io/docs/babel-parser)

Record a required exception in `tooling/comment-exceptions.json`. Each `comments` entry has an exact repository-relative `file`, the full `text` including delimiters, and a `reason` identifying the external requirement. A `generated` entry has a specific `file` and a `reason` naming its generator. For example, a future project that genuinely requires a triple-slash type reference could register:

```json
{
  "comments": [
    {
      "file": "apps/client/env.d.ts",
      "text": "/// <reference types=\"some-runtime\" />",
      "reason": "The chosen runtime requires this ambient declaration in its generated environment contract."
    }
  ],
  "generated": []
}
```

Review exception changes alongside the source and remove obsolete entries. If a new language or syntax needs different parsing, use its maintained parser/linter and add representative fixtures. Until that gate exists, review comments in CSS, HTML, native languages and other sources manually. Keep mandatory generated and third-party licensing text intact.

## TypeScript, React and maintenance

- Inherit the strict profile. Prefer narrowing from `unknown`, discriminated unions for mutually exclusive states and explicit types at module boundaries. Validate untrusted input at runtime. Treat casts and type suppressions as review points.
- Keep feature-specific types, presentation and tests near the feature. Factor a pure rule out when it has independent meaning. Introduce an adapter at an I/O boundary, and a shared package when consumers or release constraints justify it.
- Derive values during render when possible. Use effects to synchronize with external systems. Cancel or supersede stale asynchronous work and expose loading, empty, failure and recovery states.
- Use native controls and accessible names, predictable focus and touch behavior. Profile a representative release build before adding caching, memoization or virtualization.
- Trace existing callers before changing an interface. Keep unrelated formatting, dependency churn and speculative abstractions outside the diff. When a repeated error survives reviews, improve the API or introduce a negative test that catches it.
