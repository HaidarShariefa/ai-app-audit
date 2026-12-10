# AI shop chatbot (secure version)

The same support chatbot as [../demo](../demo), with the model's power limited and the server in control: signed sessions, one server-checked tool, amounts taken from our own records, a human approves every refund, input limits, rate limits, and tests (run `node --test`).

Same idea as the vulnerable demo, but fixed. Use it to check the audit prompt. A good audit should report mostly SAFE here and should **not invent problems**. It will still list a few honest Low items and "needs manual check" items, because some things cannot be seen from the code. See EXPECTED_RESULTS.md after you have run the audit.

Fake data only. Do not deploy this as it is.
