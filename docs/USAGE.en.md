# Usage

Review account activity and module-owned event reports without a third-party analytics service.

## Prerequisites

Sign in as an administrator after the module is enabled. Database and account services must be available for complete reports.

## Examples

1. Sign in as an administrator and open Administration → Analytics.
2. Choose a 7-, 30- or 90-day reporting range and press Refresh. Wait for the chart and report requests to finish before reading the results.
3. Compare account totals, enabled accounts, seven-day activity, 30-day dormancy and role distribution with the daily registration chart. Event summaries describe only records submitted to Analytics; they are not a history of every Cognis operation.
4. Read recent events for the selected view. A failed refresh leaves the controls available to retry; changing the range alone does not refresh a completed report.

The installed administrator commands provide the same reports:

```sh
cognisctl modules:analytics:metrics
cognisctl modules:analytics:series 30
cognisctl modules:analytics:eventSummary 30
cognisctl modules:analytics:activityLog 20
```

To record an administrator event and then read it:

```sh
cognisctl modules:analytics:activityLog:record report_exported '{"format":"csv"}'
cognisctl modules:analytics:activityLog 1
```

This example records a module event with non-secret metadata. It does not inspect an exported file or send it to an external analytics service. Omitting the activity-log limit requests all matching records.

## Expected Results

Reports reflect authorized account information and module-owned events for the selected range. Event submission does not send telemetry to an external analytics provider.

## Troubleshooting

Refresh stale charts, confirm administrator access and inspect service availability for failed reports. Keep secrets and private message contents out of event metadata.
