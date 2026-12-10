<!-- feature-kit -->
# Analysis — mvp-f05-f07-next-steps

**Verdict:** READY  
**Scope:** FE  
**Has UI:** yes  
**Designs:** none — reuse ResultPage patterns  
**BE source:** none — client-only  
**approved:** delegated (user: hoàn thành tất cả + tự suggest khi stuck)

## Behavior
### Result
| id | given | when | then | source |
|----|-------|------|------|--------|
| B-01 | flags.legal true | result renders | FlagNotice legal + CTA “trước đặt cọc” visible | requirement F05 |
| B-02 | flags.structural true | result renders | structure flag keeps “trước đặt cọc” wording | copy existing + F05 |
| B-03 | result shown | user picks a next-step | selection acknowledged; no buy/sell advice | requirement F06 |
| B-04 | estimate mid > 0 | result renders | cash buffer hint separate from repair range | requirement F07 D-01 |
| B-05 | legal items 24–25 selected | estimate | not added to VND total | estimate.test existing |

## Data
| UI need | Endpoint | Field | Status | Proposed name |
|---------|----------|-------|--------|---------------|
| next step choice | n/a | local state | live | `nextStepId` |
| buffer VND | n/a | derived | live | `cashBufferHint()` |

## Gaps
| id | type | question | why | options | reversible |
|----|------|----------|-----|---------|------------|
| — | — | none blocking | — | — | — |

## Decisions
| id | gap | decision | status | affects |
|----|-----|----------|--------|---------|
| D-01 | buffer formula | 15% mid ±20% display | decided | F07 |
| D-02 | analytics | UI state only | decided | F06 |
| D-03 | legal CTA | in-flag copy, no vendor link | decided | F05 |

## Already covered by code
- F01 ChecklistPage progress + severity
- F02 EstimateRange + disclaimer
- F03 shareUrl / clipboard / edit
- F04 EstimateExplain
- Legal money exclusion items 24–25
