# Review for hardcoded error logs

**Feature Branch:** fix-diagnostic-event-review

## Check new error logs in pull requests

Automated review flags new error and fatal log messages that contain hardcoded prose. Use stable event IDs and structured metadata for diagnostics.

## Update diagnostic review

The check resolves log messages and aliases within their lexical scope. Git or checkout history may be unavailable on some runners, so CI reports a skipped comparison and continues.

## Commits

- [56cd980](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/56cd9808064ef7103c385448bd985be4b42c3ac6)
- [7e44a01](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/7e44a010435f62f447a272ac7f78cf393a9a485a)
