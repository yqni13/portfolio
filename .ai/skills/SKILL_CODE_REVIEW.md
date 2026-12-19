---
name: code-review
description: Reviews code changes for code quality and issues. Use when name is called as command (with optional parameters) or checking code changes.
command: "/code-review [parameter]"
---

# `SKILL: Code Review`

## Modes

### 1. Local PR review (committed changes)
Review `git diff` for committed changes of current branch vs origin/development with provided PR number parameter.

### 2. Local PR filtered review (committed changes)
Review `git diff` for committed changes of current branch vs origin/development with provided PR number and filter parameter(s).

### 3. Local interim review (uncommitted changes)
Review `git diff` for current uncommitted changes when --interim is provided.

### 4. Local interim filtered review (uncommitted changes)
Review `git diff` for current uncommitted changes when --interim and filter parameter(s) are provided.

## How to execute

### Step 0: Trivial changes
Note if changes are trivial (less than or equal to 4 changed lines of code), but still proceed unless skipped.

---

### Step 1: Determine mode
Detect automatically based on parameters/context; ask the user only if ambiguous.
- if PR number is provided [--pr=NUMBER] -> Local PR review
- if PR number and specific filter are provided [--pr=NUMBER] [--filter=CRITERIA[,CRITERIA...]] -> Local PR filtered review
- if "interim" flag is provided [--interim] -> Local interim review
- if "interim" flag and specific filter are provided [--interim] [--filter=CRITERIA[,CRITERIA...]] -> Local interim filtered review

Optional modifier (applies to all modes, does not change mode selection):
- [--depth=DEPTH] (default: `precise`; see Step 3 for behavior)

---

### Step 2: Get diff
#### PR or PR + Filtered:
Ignore unstaged files and use the following command only to get code changes for the review:
```sh
git diff --merge-base origin/development -- . \
    ':!package-lock.json' \
    ':!environment.ts' \
    ':!**/dist/**' \
    ':!dist/**'
```

#### Interim, Filtered or Interim + Filtered:
```sh
git diff HEAD -- . \
    ':!package-lock.json' \
    ':!environment.ts' \
    ':!**/dist/**' \
    ':!dist/**'
```

---

### Step 3: Get context
Forbidden context:
- Never read or touch the following files: `environment.ts`, `set-env.dev.ts`, `.env`

Read context based on parameter `--depth` (default: `precise`):
- **overview**: Analyze the filtered `git diff` only. Open additional files only if a finding can't be verified from the diff alone.
- **precise**: Start from the `git diff`, then open only relevant sections/symbols (functions, imports, types, callers) in affected files. Read `package.json` or `tsconfig`/`eslint` configs only when dependency, typing, or lint rules are directly involved.
- **full**: Read every changed file in full plus directly referenced modules and relevant project configs (`package.json`, `tsconfig`, `eslint`).

Escalation rule (applies to `overview` and `precise`):
- If a candidate issue reaches Medium/High/Critical confidence or remains ambiguous, read the surrounding block or full file before finalizing the finding.

---

### Step 4: Comprehensive Analysis
Apply ALL relevant checks from the checklist below (comprehensive review checklist).

---

### Step 5: Confidence Scoring
Rate each issue 0-100:
| Score  | Confidence | When to use |
|--------|------------|-------------|
| 90-100 | Critical   | Clear vulnerability (SQL injection with user input), obvious crash, etc |
| 70-89  | High       | Likely bug, security risk, definite code smell |
| 50-69  | Medium     | Potential issue, needs context to confirm |
| 25-49  | Low        | Style preference, minor suggestion |
| 0-24   | Skip       | Probably false positive, pre-existing, or nitpick |

Only report issues with confidence greater than or equal to 25.

Mark as false positive and skip:
- Issues that linters will catch (eslint, prettier)
- Pedantic nitpicks without real impact
- Code that looks wrong but has valid reason (check comments)
- Issues with explicit ignore comments (`// eslint-disable`, `TODO(yqni13)`, ...)

---

### Step 6: Output result
Create a new Markdown file in root directory of the project named `<YYYY-MM-DD>_REVIEW_OUTPUT.md`.

Format rules:
- Use `[<current_branch> vs <comparing_branch>]` for **Diff** in Mode 1 or 2.
- Use `[<current_branch>::uncommitted]` for **Diff** in Mode 3 or 4.
- Omit severity sections with 0 issues (or keep them only if needed by your workflow).

Template:
```markdown
## Code Review Summary

**Review duration**: hh:mm:ss
**Parameters**: <key>[=<value>], ...
**Diff**: <diff_value>
**Reviewed**: <number> files, <number> lines changed
**Risk level**: <confidence>
**Checklist output**:
- Found <number> <checklist_criteria> issues.
...

### Critical (<number_of_issues>)
- [<checklist_criteria::checklist_sub-criteria>]
  [file:line]
  - [ ] DONE
  Description (why it matters)

### High (<number_of_issues>)
- [<checklist_criteria::checklist_sub-criteria>]
  [file:line]
  - [ ] DONE
  Description

### Medium (<number_of_issues>)
- [<checklist_criteria::checklist_sub-criteria>]
  [file:line]
  - [ ] DONE
  Description

### Low (<number_of_issues>)
- [<checklist_criteria::checklist_sub-criteria>]
  [file:line]
  - [ ] DONE
  Description
```



## COMPREHENSIVE REVIEW CHECKLIST

### 1. SECURITY (OWASP Top 10 + Extended)

#### 1.1 Injection
- [ ] **SQL Injection** — User input in SQL queries without parameterization
- [ ] **NoSQL Injection** — Unsanitized input in MongoDB/similar queries
- [ ] **Command Injection** — User input passed to shell commands (exec, spawn, system)
- [ ] **LDAP Injection** — User input in LDAP queries
- [ ] **XPath Injection** — User input in XML queries
- [ ] **Template Injection** — User input in template engines (SSTI)
- [ ] **Header Injection** — User input in HTTP headers (CRLF)
- [ ] **Log Injection** — Unsanitized data written to logs

#### 1.2 Broken Authentication
- [ ] **Weak password requirements** — No complexity enforcement
- [ ] **Missing brute-force protection** — No rate limiting on login
- [ ] **Session fixation** — Session ID not regenerated after login
- [ ] **Insecure session storage** — Sessions in localStorage (XSS vulnerable)
- [ ] **Missing logout** — No session invalidation
- [ ] **Predictable tokens** — Using weak random generators for tokens
- [ ] **Password in URL** — Credentials in query parameters

#### 1.3 Sensitive Data Exposure
- [ ] **Hardcoded secrets** — API keys, passwords, tokens in code
- [ ] **Secrets in logs** — Sensitive data written to console/logs
- [ ] **Secrets in error messages** — Stack traces exposing internals
- [ ] **Unencrypted sensitive data** — PII/credentials not encrypted at rest
- [ ] **Weak cryptography** — MD5, SHA1 for passwords, short keys
- [ ] **Missing HTTPS** — HTTP links for sensitive operations
- [ ] **Sensitive data in URLs** — Tokens/IDs in GET parameters
- [ ] **Excessive data exposure** — Returning more fields than needed in API

#### 1.4 Broken Access Control
- [ ] **Missing authorization checks** — Actions without permission verification
- [ ] **IDOR (Insecure Direct Object Reference)** — Accessing resources by ID without ownership check
- [ ] **Privilege escalation** — User can access admin functions
- [ ] **CORS misconfiguration** — Wildcard or overly permissive origins
- [ ] **Missing function-level access control** — API endpoints without role checks
- [ ] **Path traversal** — User input in file paths (../)
- [ ] **Forced browsing** — Unprotected admin/debug endpoints

#### 1.5 Security Misconfiguration
- [ ] **Debug mode in production** — Verbose errors, stack traces exposed
- [ ] **Default credentials** — Unchanged default passwords
- [ ] **Unnecessary features enabled** — Unused endpoints, methods
- [ ] **Missing security headers** — No CSP, X-Frame-Options, etc.
- [ ] **Directory listing enabled** — Exposed file structure
- [ ] **Permissive file permissions** — World-readable sensitive files

#### 1.6 Cross-Site Scripting (XSS)
- [ ] **Reflected XSS** — User input echoed without encoding
- [ ] **Stored XSS** — Database content rendered without sanitization
- [ ] **DOM XSS** — Client-side JS using unsafe sinks (innerHTML, eval)
- [ ] **Missing Content-Security-Policy** — No CSP headers
- [ ] **Template literal injection** — User input in template strings

#### 1.7 Insecure Deserialization
- [ ] **Unsafe JSON parsing** — eval() for JSON
- [ ] **Object deserialization** — pickle, serialize without validation
- [ ] **Prototype pollution** — Object.assign/merge with user input

#### 1.8 Using Components with Known Vulnerabilities
- [ ] **Outdated dependencies** — Check package.json against vulnerability databases
- [ ] **Abandoned packages** — Dependencies with no recent updates
- [ ] **Typosquatting** — Suspicious package names

#### 1.9 Insufficient Logging & Monitoring
- [ ] **Missing audit logs** — No logging for security events
- [ ] **Missing error handling** — Silent failures
- [ ] **No alerting** — Security events not monitored

#### 1.10 Additional Security Checks
- [ ] **SSRF (Server-Side Request Forgery)** — User-controlled URLs in server requests
- [ ] **Open Redirect** — User input in redirect URLs
- [ ] **CSRF protection missing** — No tokens for state-changing operations
- [ ] **JWT issues** — Weak secret, algorithm confusion, no expiry
- [ ] **Regex DoS (ReDoS)** — Catastrophic backtracking in regex
- [ ] **Mass assignment** — Binding request body directly to models
- [ ] **File upload vulnerabilities** — No type validation, path traversal
- [ ] **Race conditions** — TOCTOU (time-of-check-time-of-use) issues

---

### 2. BUGS & LOGIC ERRORS

#### 2.1 Null/Undefined Handling
- [ ] **Null pointer dereference** — Accessing properties of null/undefined
- [ ] **Missing null checks** — Optional chaining not used where needed
- [ ] **Null coalescing issues** — Wrong default values
- [ ] **Falsy value confusion** — 0, '', false treated as null

#### 2.2 Type Issues
- [ ] **Type coercion bugs** — == instead of ===
- [ ] **Implicit type conversion** — String + Number concatenation
- [ ] **Missing type checks** — typeof/instanceof not used
- [ ] **Type assertion abuse** — Unsafe 'as' casts in TypeScript
- [ ] **Any type overuse** — Losing type safety

#### 2.3 Async/Concurrency
- [ ] **Missing await** — Unhandled promises
- [ ] **Unhandled promise rejection** — No .catch() or try/catch
- [ ] **Race conditions** — Shared state without synchronization
- [ ] **Deadlocks** — Circular waiting for resources
- [ ] **Callback hell** — Nested callbacks instead of async/await
- [ ] **Memory leaks from listeners** — Event listeners not removed
- [ ] **Stale closures** — Capturing old values in closures

#### 2.4 Loop/Iteration Errors
- [ ] **Off-by-one errors** — Wrong loop bounds
- [ ] **Infinite loops** — Missing break condition
- [ ] **Mutating while iterating** — Modifying collection during loop
- [ ] **forEach with async** — Not waiting for async operations

#### 2.5 Boundary/Edge Cases
- [ ] **Empty array/object** — Not handling empty collections
- [ ] **Single element** — Edge case for arrays with one item
- [ ] **Negative numbers** — Not handling negative input
- [ ] **Zero division** — Dividing without checking denominator
- [ ] **Integer overflow** — Large number calculations
- [ ] **Floating point precision** — 0.1 + 0.2 !== 0.3
- [ ] **Unicode/encoding** — Special characters not handled
- [ ] **Timezone issues** — Date handling without timezone awareness
- [ ] **Daylight saving time** — Date calculations across DST

#### 2.6 State Management
- [ ] **Stale state** — React setState with stale closure
- [ ] **Missing state updates** — UI not reflecting state
- [ ] **State mutation** — Direct state modification
- [ ] **Prop drilling issues** — Props passed too deep
- [ ] **Unnecessary re-renders** — Missing memoization

#### 2.7 Error Handling
- [ ] **Empty catch blocks** — Swallowing errors silently
- [ ] **Generic error handling** — Catching all without specificity
- [ ] **Missing finally** — Resources not cleaned up
- [ ] **Rethrowing without context** — Losing stack trace
- [ ] **Error in error handler** — Handler itself can throw

#### 2.8 Resource Management
- [ ] **Resource leaks** — Files, connections not closed
- [ ] **Memory leaks** — Objects not garbage collected
- [ ] **Connection pool exhaustion** — Not returning connections
- [ ] **File handle leaks** — Streams not closed
- [ ] **Timer leaks** — setInterval not cleared

#### 2.9 Business Logic
- [ ] **Wrong calculations** — Incorrect formulas
- [ ] **Missing validation** — Business rules not enforced
- [ ] **State machine violations** — Invalid state transitions
- [ ] **Duplicate operations** — Same action performed twice
- [ ] **Missing rollback** — Partial updates on failure

---

### 3. PERFORMANCE

#### 3.1 API/Network
- [ ] **Missing caching** — No Cache-Control headers
- [ ] **Over-fetching** — Returning more data than needed
- [ ] **Under-fetching** — Multiple requests for related data
- [ ] **No compression** — Missing gzip/brotli
- [ ] **Chatty APIs** — Too many small requests
- [ ] **Missing pagination** — Large response payloads
- [ ] **Synchronous external calls** — Blocking on I/O
- [ ] **Missing timeouts** — No timeout on HTTP calls
- [ ] **Missing retry logic** — No retry for transient failures

#### 3.2 Frontend
- [ ] **Large bundle size** — Missing code splitting
- [ ] **Render blocking resources** — CSS/JS blocking paint
- [ ] **Large images** — Unoptimized images
- [ ] **Missing lazy loading** — Loading offscreen content
- [ ] **Layout thrashing** — Forced synchronous layouts
- [ ] **Heavy animations** — Expensive CSS/JS animations
- [ ] **Memory leaks** — Detached DOM nodes
- [ ] **Long tasks** — Blocking main thread >50ms

#### 3.3 Algorithms
- [ ] **O(n²) or worse** — Nested loops on large data
- [ ] **Repeated calculations** — No memoization
- [ ] **String concatenation in loops** — Using += for strings
- [ ] **Inefficient data structures** — Array instead of Set/Map
- [ ] **Unnecessary copying** — Deep clone when not needed
- [ ] **Redundant sorting** — Sorting already sorted data

---

### 4. CODE QUALITY

#### 4.1 Readability
- [ ] **Poor naming** — Unclear variable/function names
- [ ] **Magic numbers** — Hardcoded values without constants
- [ ] **Long functions** — Functions >50 lines
- [ ] **Deep nesting** — >3 levels of indentation
- [ ] **Complex conditionals** — Hard to understand if/else chains
- [ ] **Missing comments for complex logic** — Unclear algorithms
- [ ] **Inconsistent naming convention** — camelCase mixed with snake_case
- [ ] **Abbreviations** — Unclear shortened names

#### 4.2 Maintainability
- [ ] **DRY violations** — Copy-pasted code
- [ ] **God objects/functions** — Doing too much
- [ ] **Tight coupling** — Hard dependencies between modules
- [ ] **Missing abstraction** — Repeated patterns not extracted
- [ ] **Premature abstraction** — Over-engineering simple code
- [ ] **Circular dependencies** — Modules importing each other
- [ ] **Dead code** — Unused functions, variables, imports
- [ ] **Commented-out code** — Old code left in comments
- [ ] **TODO/FIXME/HACK** — Technical debt markers

#### 4.3 SOLID Principles
- [ ] **Single Responsibility** — Class/function doing multiple things
- [ ] **Open/Closed** — Modifying instead of extending
- [ ] **Liskov Substitution** — Subclasses breaking parent contract
- [ ] **Interface Segregation** — Fat interfaces
- [ ] **Dependency Inversion** — Depending on concretions

#### 4.4 Error Messages
- [ ] **Generic error messages** — "Something went wrong"
- [ ] **Technical jargon for users** — Stack traces shown to users
- [ ] **Missing error codes** — No way to identify errors
- [ ] **Non-actionable errors** — User doesn't know what to do

#### 4.5 API Design
- [ ] **Inconsistent response format** — Different structures per endpoint
- [ ] **Wrong HTTP methods** — POST for GET operations
- [ ] **Wrong status codes** — 200 for errors
- [ ] **Missing versioning** — No API version in path/header
- [ ] **Breaking changes** — Removing/renaming fields
- [ ] **Missing documentation** — No OpenAPI/Swagger

#### 4.6 Configuration
- [ ] **Hardcoded configuration** — No environment variables
- [ ] **Missing defaults** — Required config without fallback
- [ ] **Scattered config** — Configuration in multiple places
- [ ] **Secrets in config files** — Credentials in committed files

---

### 5. TESTING

#### 5.1 Test Coverage
- [ ] **Missing unit tests** — Critical functions untested
- [ ] **Missing integration tests** — API endpoints untested
- [ ] **Missing edge case tests** — Only happy path tested
- [ ] **Missing error case tests** — Error handling untested
- [ ] **Low coverage on changed files** — New code not tested

#### 5.2 Test Quality
- [ ] **Flaky tests** — Tests that sometimes fail
- [ ] **Slow tests** — Tests taking too long
- [ ] **Test interdependence** — Tests depending on order
- [ ] **Missing assertions** — Tests without expect/assert
- [ ] **Testing implementation** — Testing how, not what
- [ ] **Mocking too much** — Testing mocks, not code
- [ ] **Missing test data cleanup** — Side effects between tests

#### 5.3 Test Patterns
- [ ] **Missing describe blocks** — No test organization
- [ ] **Unclear test names** — "test1", "should work"
- [ ] **Arrange-Act-Assert** — Unclear test structure
- [ ] **Missing fixtures** — Repeated test data setup

---

### 6. ACCESSIBILITY (a11y)

- [ ] **Missing alt text** — Images without alt attributes
- [ ] **Missing form labels** — Inputs without labels
- [ ] **Color contrast** — Insufficient contrast ratio
- [ ] **Keyboard navigation** — Not usable without mouse
- [ ] **Missing ARIA labels** — Interactive elements without labels
- [ ] **Focus management** — Focus not handled in modals/SPAs
- [ ] **Missing skip links** — No way to skip navigation
- [ ] **Missing heading hierarchy** — Improper h1-h6 usage
- [ ] **Auto-playing media** — No way to stop audio/video
- [ ] **Missing screen reader text** — Icons without labels

---

### 7. DOCUMENTATION

- [ ] **Missing README** — No project documentation
- [ ] **Outdated documentation** — Docs don't match code
- [ ] **Missing API docs** — No endpoint documentation
- [ ] **Missing JSDoc/TSDoc** — Public APIs undocumented
- [ ] **Missing changelog** — No record of changes
- [ ] **Missing setup instructions** — Hard to get started
- [ ] **Broken links** — Dead URLs in README, docs, or code comments
- [ ] **Relative link errors** — Wrong paths to internal docs/files

---

### 8. GIT/VERSION CONTROL

- [ ] **Large files committed** — Binary files, node_modules
- [ ] **Secrets in history** — API keys in past commits
- [ ] **Merge conflicts markers** — Unresolved conflicts
- [ ] **Mixed line endings** — CRLF/LF issues
- [ ] **Missing .gitignore entries** — Temporary files tracked
- [ ] **Large commits** — Too many changes in one commit
- [ ] **Unclear commit messages** — "fix", "update", "wip"

---

## LANGUAGE-SPECIFIC CHECKS (apply if relevant files detected)

### 9. TYPESCRIPT (if .ts, .tsx files)

- [ ] **Any type abuse** — Using `any` to bypass type checking
- [ ] **Type assertion abuse** — Unsafe `as` casts without validation
- [ ] **Missing return types** — Public functions without explicit return type (except: void)
- [ ] **Implicit any** — Variables without type annotation (except base types: string, number, boolean)
- [ ] **Non-null assertion** — Overuse of `!` operator
- [ ] **Enum vs union** — Using enum where union type is better
- [ ] **Unused exports** — Exported types/functions never imported

---

## Parameters

| Parameter    | Description | Default |
|--------------|-------------|---------|
| `--pr`       | PR number   | undefined |
| `--interim`  | Focus only on uncommitted changes | undefined |
| `--filter`   | Focus area: `security`, `performance`, `bugs`, `quality`, `testing`, `a11y`, `all` (single or comma-separated) | `all` |
| `--depth`    | Context reading depth: `overview`, `precise`, `full` | `precise` |

## Examples
This is what is expected from a code review request (in hinted examples):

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
