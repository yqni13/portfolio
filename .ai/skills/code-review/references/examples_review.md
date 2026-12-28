# Code-Review Examples
Is used for skill `code-review` in Step 6.
It contains examples to show what the output should look like.


### Example 1: Full review

```
User: "/code-review --pr=217 --depth=full"

AI Agent: [git diff --merge-base origin/development -- . ':!package-lock.json' ':!environment.ts' ':!**/dist/**' ':!dist/**']
AI Agent: [comprehensive analysis using all checklists]
AI Agent: Found 3 security issues.
AI Agent: Found 1 performance issue.
AI Agent: Found 1 code quality issues.
AI Agent:
## $\textsf{\color{forestgreen}Code Review Summary}$

| Item | Value |
|------|-------|
| **Review duration** | 00:02:11 |
| **Parameters** | --pr=217, --filter=all, --depth=full |
| **Diff** | `feat-xyz-github-contribution-chart` vs `origin/development` |
| **Reviewed** | 18 files, 234 lines changed |
| **Risk level** | High |

<br>**Checklist output**:
- Found 3 security issues.
- Found 1 performance issue.
- Found 1 code quality issues.

<br>**Notes on diff scope**:
- ...

<br>

### $\textsf{\color{brown}Critical (2)}"
1. [Security::SQL Injection]<br>
[src/api/auth.ts:45]<br>
User input passed directly to query
<br>[ ] IGNORED
<br>[ ] DONE

---

2. [Security::Weak cryptography]<br>
[src/utils/crypto.ts:12]<br>
Using MD5 for password hashing:
<br>a) The MD5 method is too weak
<br>b) Support for this crypthography method is denied in current dependency
<br>[ ] IGNORED
<br>[ ] DONE

<br>

### $\textsf{\color{goldenrod}High (2)}$
1. [Security::Missing authorization]<br>
[src/services/user.ts:78-85]<br>
IDOR vulnerability
<br>[ ] IGNORED
<br>[ ] DONE

---

2. [Performance::Missing lazy loading]<br>
[src/api/data.ts:23]<br>
All components are loaded concurrently on application init
<br>[ ] IGNORED
<br>[ ] DONE

<br>

### $\textsf{\color{salmon}Medium (1)}$
1. [Code Quality::Single Responsibility]<br>
[src/services/init.ts]<br>
Function abc() is doing too many different things
<br>[ ] IGNORED
<br>[ ] DONE
```

### Example 2: Security-focused review

```
User: "/code-review --interim --filter=security"

AI Agent: [git diff HEAD -- . ':!package-lock.json' ':!environment.ts' ':!**/dist/**' ':!dist/**']
AI Agent: [comprehensive analysis using only security checklist]
AI Agent: Found 3 security issues.
AI Agent: 
## $\textsf{\color{forestgreen}Code Review Summary}$

| Item | Value |
|------|-------|
| **Review duration** | 00:01:58 |
| **Parameters** | --interim, --filter=security, --depth=precise|
| **Diff** | `patch-abc-time-output-management`::uncommitted |
...
```

### Example 3: Performance review

```
User: "/code-review --interim --filter=performance,security,bugs"

AI Agent: [git diff HEAD -- . ':!package-lock.json' ':!environment.ts' ':!**/dist/**' ':!dist/**']
AI Agent: [comprehensive analysis using performance, security and bugs checklist]
AI Agent: Found 2 performance issues.
AI Agent: Found 1 security issue.
AI Agent: Found 3 bugs & logic error issues.
AI Agent: 
## $\textsf{\color{forestgreen}Code Review Summary}$

| Item | Value |
|------|-------|
| **Review duration** | 00:02:37 |
| **Parameters** | --interim, --filter=performance,security,bugs, --depth=precise |
| **Diff** | `feat-jkl-notification-api`::uncommitted |
...
```

