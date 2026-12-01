---
description: Generate Jira-traceable Playwright automation
agent: agent
---
Ask for Jira issue key and approved test URL if missing. Read the issue via Atlassian MCP. Save original criteria with AC IDs in requirements/<issue>.json. Design scenarios and map each to AC IDs; record ambiguities and request approval. After approval, inspect the approved application using Playwright MCP, without changing state unless authorised. Generate page objects and tests using verified locators and explicit business assertions. Produce requirements/<issue>-coverage.json mapping AC IDs to test titles and status (planned, blocked, implemented, passed, failed). Show changes and request approval before running npm run typecheck and npm test. Report actual results and remaining gaps. Never update Jira or push code automatically.
