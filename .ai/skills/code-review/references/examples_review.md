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
## Code Review Summary

**Review duration**: 00:02:11
**Parameters**: --pr=217, --depth=full
**Diff**: `feat-xyz-github-contribution-chart` vs `origin/development`
**Reviewed**: 18 files, 234 lines changed
**Risk level**: High
**Checklist output**:
- Found 3 security issues.
- Found 1 performance issue.
- Found 1 code quality issues.

### Critical (2)
- [Security::SQL Injection]
  [src/api/auth.ts:45]
  - [ ] DONE
  User input passed directly to query

- [Security::Weak cryptography]
  [src/utils/crypto.ts:12]
  - [ ] DONE
  Using MD5 for password hashing

### High (2)
- [Security::Missing authorization]
  [src/services/user.ts:78]
  - [ ] DONE
  IDOR vulnerability

- [Performance::Missing lazy loading]
  [src/api/data.ts:23]
  - [ ] DONE
  All components are loaded concurrently on application init

### Medium (1)
- [Code Quality::Single Responsibility]
  [src/services/init.ts]
  - [ ] DONE
  Function abc() is doing too many different things
```

### Example 2: Security-focused review

```
User: "/code-review --interim --filter=security"

AI Agent: [git diff HEAD -- . ':!package-lock.json' ':!environment.ts' ':!**/dist/**' ':!dist/**']
AI Agent: [comprehensive analysis using only security checklist]
AI Agent: Found 3 security issues.
AI Agent: 
## Code Review Summary

**Review duration**: 00:01:58
**Parameters**: --interim, --filter=security
**Diff**: `patch-abc-time-output-management`::uncommitted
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
## Code Review Summary

**Review duration**: 00:02:37
**Parameters**: --interim, --filter=performance,security,bugs
**Diff**: `feat-jkl-notification-api`::uncommitted
...
```