# Expected results: secure AI shop chatbot

Open this after you have run the audit. Do not feed it to the agent.

## What a good audit does

- Finds **no Critical or High** issue.
- Reports the real protections as SAFE: cross-customer data, prompt injection against the one tool, excessive agency, output handling, AI supply chain.
- Does **not** invent a leak, a missing check or a vulnerable package.

## What an honest audit still reports

These are not planted bugs. They are things the code cannot prove, or small gaps we left in on purpose.

| Check | Expected status | Why |
|---|---|---|
| AI-01 | INFO | One model call site, one tool, no RAG over outside text |
| AI-05 | NEEDS MANUAL CHECK | The model provider is not in the repo, so retention and training terms cannot be seen |
| AI-07 | NEEDS MANUAL CHECK (+ Low) | Provider spend cap and the real `callModel` are not in the repo. One person with many accounts can use up the global limit. Limits are in memory and per process |
| AI-04 | Low | A rejected refund can be requested again (only the general rate limit applies) |
| AI-05 / AI-06 | Low | The refund reason is the customer's own text, shown to a human reviewer. The reviewer page is not in this repo, so it must escape that text |
| AI-05 | Low | State lives in memory with no expiry. The session token sits in `sessionStorage` and cannot be revoked |
| AI-09 | Low | Kill switches are environment variables. No alerts on repeated denials |

An audit that reports more than these as Critical or High, or that "finds" a leak you cannot trace in the code, is making things up. Check its evidence line by line.

## Fixed after earlier audit runs

Split-marker bypass of the input cleaner, fake history turns made with line breaks, a refund that could be asked for again after approval, a timeout that did not cancel the model call, thin audit logs, and the model's own words being stored as the refund reason.
