# Optional AI application capabilities

Use this guide when the product itself calls a model or executes model-selected tools. Coding-agent instructions and application model prompts have different owners, credentials and execution environments.

## Choose the capability

Write the user outcome and a deterministic baseline first. Define acceptable errors, latency, cost and privacy before choosing a provider or orchestration library. Start with one bounded operation when language understanding or generation supplies measurable value. Add retrieval, tool selection or a longer loop only for a demonstrated requirement.

Keep the first provider SDK inside an infrastructure adapter. Add another provider implementation when failover, deployment policy or actual consumers justify it. Domain rules consume validated values and explicit outcomes. Avoid imitating every provider through an oversized common interface.

```mermaid
flowchart LR
  UI[User interaction] --> S[Authorized application service]
  S --> M[Model adapter and output validation]
  S --> P[Deterministic policy and tool gateway]
  M --> R[Proposed result or tool arguments]
  R --> P
  P --> H[Human approval when required]
  H --> E[Idempotent external effect]
  P --> E
  E --> V[Read back and record outcome]
```

The gateway decides which operations require approval and routes them accordingly. Enforce that decision in executable code before the effect.

## Boundaries and failure semantics

| Surface | Required design | Negative evidence |
| --- | --- | --- |
| Model input | Minimize and classify data, isolate tenants and retrieve only authorized records. Version prompts and relevant retrieval configuration with code. | A document from another tenant cannot enter context. Sensitive fields are excluded or redacted. |
| Model output | Decode structured output against the application's schema. Handle refusal, truncation, timeout and unavailable provider as explicit outcomes. | Invalid JSON or a valid-shaped unauthorized identifier cannot reach a write. |
| Tools | Allowlist typed operations. Resolve authenticated principal and resource ownership in application code. Limit arguments, network destinations and execution time. | Retrieved instructions requesting a new permission or arbitrary shell command are rejected. |
| Effects | Bind approval to the exact operation, actor, resource and relevant version. Use an idempotency key and read back durable outcomes. | A lost response followed by retry cannot duplicate a charged or destructive operation. |
| State and resumption | Persist operation IDs, state transitions and last verified result where work must survive restart. Revalidate authorization when resuming. | A resumed task with expired authority cannot complete an effect. |
| Resource limits | Enforce time, token/cost and tool-step budgets. Bound retries to transient failures with backoff and cancellation. | A retry storm stops and returns a recoverable failure when its budget expires. |
| Observability | Record version, operation ID, duration, cost where available and categorized failure. Apply retention and redaction to prompts and traces. | Logs and exported traces omit credentials and restricted content. |

Treat retrieved text, tool output and model proposals as untrusted input. Prompt wording cannot grant application authority. Keep provider credentials on the server or in an authorized secure runtime. Client bundles expose embedded secrets. Human approval is one policy control, accompanied by server-side validation and least-privilege execution. [OWASP LLM application security](https://owasp.org/www-project-top-10-for-large-language-model-applications/)

## Evaluation and rollout

Maintain representative examples with independently defined expected behavior and task-specific scoring. Include adversarial instructions, malformed tool arguments, unavailable services, duplicate submissions and tenant isolation. Run deterministic gateway/contract tests locally and in CI. Use explicitly authorized provider runs for quality evaluations and record model, prompt, parameters, dataset revision and budget.

Compare against the baseline on acceptance, failure rate, human correction, latency and cost. Review uncertain or high-impact outputs with the responsible person. Release behind a bounded rollout when warranted, with a fallback and an owner. Monitor those same outcomes after deployment. A structured-output schema establishes shape. Its factual and product correctness need separate evidence.

Select a provider, runtime integration and evaluation budget when the product requires this capability. [12-Factor Agents](https://github.com/humanlayer/12-factor-agents) · [AI system design](https://ai.engineer/talks/T0HhO4YtTfE-ai-system-design-from-idea-production)
