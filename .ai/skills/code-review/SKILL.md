---
name: code-review
description: Reviews code changes by specific checklist for code quality and issues, and creates markdown file with review output, defined by a certain template. Use when called as command with optional parameters (`/code-review [parameter]`) or in context of task.
metadata:
  author: yqni13
  version: "2.3"
---

# `SKILL: Code Review`

## MODES

### 1. Local PR review (committed changes)
Review `git diff` for committed changes of current branch vs origin/development with provided PR number parameter.

### 2. Local PR filtered review (committed changes)
Review `git diff` for committed changes of current branch vs origin/development with provided PR number and filter parameter(s).

### 3. Local interim review (uncommitted changes)
Review `git diff` for current uncommitted changes when --interim is provided.

### 4. Local interim filtered review (uncommitted changes)
Review `git diff` for current uncommitted changes when --interim and filter parameter(s) are provided.

## HOW TO EXECUTE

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
| Score  | Confidence | When to use | Colorcode |
|--------|------------|-------------|-----------|
| 90-100 | Critical   | Clear vulnerability (SQL injection with user input), obvious crash, etc | brown |
| 70-89  | High       | Likely bug, security risk, definite code smell | goldenrod |
| 50-69  | Medium     | Potential issue, needs context to confirm | salmon |
| 25-49  | Low        | Style preference, minor suggestion | cornflowerblue |
| 0-24   | Skip       | Probably false positive, pre-existing, or nitpick | seagreen |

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
- If a checklist_criteria contains "&" character, use "\&" within the $\textsf{\color{<confidence_colorcode>}<checklist_criteria::checklist_sub-criteria>}$ listing. Ignore this instruction for the listing within "Checklist output".
- The <divider> equals "---" when another listing item from the same confidence follows.
- The <divider> equals "<br>" when the next confidence follows.
- The listing of issues within a confidence uses numbers in ascending order ["1.", "2.", "3.", ...].
- The listing of a description within an issue uses letters in ascending order of the alphabet ["<br>a)", "<br>b)", "<br>c)", ...].

Template:
```markdown
## $\textsf{\color{forestgreen}Code Review Summary}$

| Item | Value |
|------|-------|
| **Review duration** | hh:mm:ss |
| **Parameters** | <key>[=<value>], ... |
| **Diff** | <diff_value> |
| **Reviewed** | <number> files, <number> lines changed |
| **Risk level** | <confidence> |

<br>**Checklist output**:
- Found <number> <checklist_criteria> issues.
...

<br>**Notes on diff scope**:
- <your_notes_on_diff_scope>
...

<br>

### $\textsf{\color{brown}Critical (<number_of_issues>)}$
<listing_number_of_issue> $\textsf{\color{orangered}<checklist_criteria::checklist_sub-criteria>}$<br>
[<file_based_on_project_root>:[<line>|<line_start>-<line_end>]]<br>
Description (why it matters)
<br>[ ] IGNORED
<br>[ ] DONE

<divider>

### $\textsf{\color{goldenrod}High (<number_of_issues>)}$
<listing_number_of_issue> $\textsf{\color{goldenrod}<checklist_criteria::checklist_sub-criteria>}$<br>
[<file_based_on_project_root>:[<line>|<line_start>-<line_end>]]<br>
Description
<br>[ ] IGNORED
<br>[ ] DONE

<divider>

### $\textsf{\color{salmon}Medium (<number_of_issues>)}$
<listing_number_of_issue> $\textsf{\color{salmon}<checklist_criteria::checklist_sub-criteria>}$<br>
[<file_based_on_project_root>:[<line>|<line_start>-<line_end>]]<br>
Description
<br>[ ] IGNORED
<br>[ ] DONE

<divider>

### $\textsf{\color{cornflowerblue}Low (<number_of_issues>)}$
<listing_number_of_issue> $\textsf{\color{cornflowerblue}<checklist_criteria::checklist_sub-criteria>}$<br>
[<file_based_on_project_root>:[<line>|<line_start>-<line_end>]]<br>
Description
<br>[ ] IGNORED
<br>[ ] DONE
```

---

## PARAMETERS

| Parameter    | Description | Default |
|--------------|-------------|---------|
| `--pr`       | PR number   | undefined |
| `--interim`  | Focus only on uncommitted changes | undefined |
| `--filter`   | Focus area: `security`, `performance`, `bugs`, `quality`, `testing`, `a11y`, `all` (single or comma-separated) | `all` |
| `--depth`    | Context reading depth: `overview`, `precise`, `full` | `precise` |

---

## COMPREHENSIVE REVIEW CHECKLIST
Load to read the complete checklist for the code review. See [checklist_review.md](references/checklist_review.md).

---

## EXAMPLES
Load to read all examples for what is expected from the code review. See [examples_review.md](references/examples_review.md).
