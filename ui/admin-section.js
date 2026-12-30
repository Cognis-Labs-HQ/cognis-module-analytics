import { normalizeTranslationResolver } from "./reuse/translation-resolver.js";
import { importReuseModule, uiCtx } from "./reuse/resources.js";
import { formatDateTime } from "./reuse/timestamp.js";
import { formatTemplate } from "./reuse/format-template.js";

function parseDays(value, fallback = 30) {
    const parsed = Number.parseInt(String(value ?? ""), 10);
    if (!Number.isFinite(parsed) || parsed < 1) return fallback;
    return Math.min(parsed, 365);
}

function buildBarChart(series, { i18n, escapeHtml }) {
    if (!series.length) {
        return `<p class="analytics-empty">${i18n.translate("module.analytics.admin.chart.no.data")}</p>`;
    }

    const chartWidth = 600;
    const chartHeight = 160;
    const paddingLeft = 36;
    const paddingRight = 12;
    const paddingTop = 12;
    const paddingBottom = 36;
    const barAreaWidth = chartWidth - paddingLeft - paddingRight;
    const barAreaHeight = chartHeight - paddingTop - paddingBottom;
    const maxCount = Math.max(...series.map((point) => point.count), 1);
    const step = barAreaWidth / series.length;
    const barWidth = Math.max(2, step - 2);

    const midCount = Math.ceil(maxCount / 2);
    const yLevels = [0, midCount, maxCount];

    const gridLines = yLevels
        .map((value) => {
            const verticalPosition =
                paddingTop + barAreaHeight - (value / maxCount) * barAreaHeight;
            return `<line x1="${paddingLeft}" y1="${verticalPosition.toFixed(1)}" x2="${(chartWidth - paddingRight).toFixed(1)}" y2="${verticalPosition.toFixed(1)}" class="analytics-chart-grid" />`;
        })
        .join("");

    const yLabels = yLevels
        .map((value) => {
            const verticalPosition =
                paddingTop + barAreaHeight - (value / maxCount) * barAreaHeight;
            return `<text x="${paddingLeft - 4}" y="${(verticalPosition + 4).toFixed(1)}" text-anchor="end" class="analytics-chart-label">${value}</text>`;
        })
        .join("");

    const bars = series
        .map((point, index) => {
            const barHeight = Math.max(
                1,
                (point.count / maxCount) * barAreaHeight,
            );
            const barX = paddingLeft + index * step + (step - barWidth) / 2;
            const barY = paddingTop + barAreaHeight - barHeight;
            return `<rect x="${barX.toFixed(1)}" y="${barY.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barHeight.toFixed(1)}" class="analytics-chart-bar" aria-label="${escapeHtml(point.date)}: ${point.count}" />`;
        })
        .join("");

    const labelStep = Math.ceil(series.length / 8);
    const xAxisLabelIndices = [];
    for (let index = 0; index < series.length; index += 1) {
        if (index % labelStep === 0) {
            xAxisLabelIndices.push(index);
        }
    }
    const lastIndex = series.length - 1;
    if (!xAxisLabelIndices.includes(lastIndex)) {
        xAxisLabelIndices.push(lastIndex);
    }
    if (xAxisLabelIndices.length > 1) {
        const previousIndex = xAxisLabelIndices[xAxisLabelIndices.length - 2];
        if (lastIndex - previousIndex < labelStep) {
            xAxisLabelIndices.splice(xAxisLabelIndices.length - 2, 1);
        }
    }

    const xLabels = xAxisLabelIndices
        .map((index) => {
            const point = series[index];
            const labelX = paddingLeft + index * step + step / 2;
            return `<text x="${labelX.toFixed(1)}" y="${chartHeight - 6}" text-anchor="middle" class="analytics-chart-label">${escapeHtml(point.date.slice(5))}</text>`;
        })
        .join("");

    const axisX = paddingLeft;
    const axisY = paddingTop + barAreaHeight;

    return `
      <figure class="analytics-chart-figure">
        <svg viewBox="0 0 ${chartWidth} ${chartHeight}" class="analytics-chart-svg" aria-hidden="true">
          ${gridLines}
          ${yLabels}
          ${bars}
          ${xLabels}
          <line x1="${axisX}" y1="${paddingTop}" x2="${axisX}" y2="${axisY}" class="analytics-chart-axis" />
          <line x1="${axisX}" y1="${axisY}" x2="${(chartWidth - paddingRight).toFixed(1)}" y2="${axisY}" class="analytics-chart-axis" />
        </svg>
      </figure>
    `;
}

function buildStatCards(metrics, { i18n }) {
    if (!metrics) {
        return `<p class="analytics-empty">${i18n.translate("module.analytics.admin.loading")}</p>`;
    }

    const roleOrder = ["owner", "admin", "moderator", "teacher", "user"];
    const roleBreakdown = metrics.roleBreakdown ?? {};
    const knownRoles = roleOrder.filter((role) => roleBreakdown[role] > 0);
    const unknownRoles = Object.keys(roleBreakdown).filter(
        (role) => !roleOrder.includes(role) && roleBreakdown[role] > 0,
    );
    const allRoles = [...knownRoles, ...unknownRoles];

    const roleRows = allRoles
        .map((role) => {
            const count = roleBreakdown[role] ?? 0;
            const pct =
                metrics.totalUsers > 0
                    ? Math.round((count / metrics.totalUsers) * 100)
                    : 0;
            const roleLabel = i18n.translate(`ui.reuse.role_${role}`) || role;
            return `
          <div class="analytics-role-row">
            <span class="analytics-role-name">${roleLabel}</span>
            <div class="analytics-role-bar-wrap">
              <div class="analytics-role-bar" style="width:${pct}%"></div>
            </div>
            <span class="analytics-role-count">${count}</span>
          </div>
        `;
        })
        .join("");

    const newUsersDaysLabel = formatTemplate(
        i18n.translate("module.analytics.admin.stat.new.users.days"),
        { days: metrics.days },
    );

    return `
      <div class="analytics-stat-cards">
        <div class="analytics-stat-card">
          <span class="analytics-stat-value">${metrics.totalUsers}</span>
          <span class="analytics-stat-label">${i18n.translate("module.analytics.admin.stat.total.users")}</span>
        </div>
        <div class="analytics-stat-card">
          <span class="analytics-stat-value">${metrics.activationRate}%</span>
          <span class="analytics-stat-label">${i18n.translate("module.analytics.admin.stat.activation.rate")}</span>
        </div>
        <div class="analytics-stat-card">
          <span class="analytics-stat-value">${metrics.enabledUsers}</span>
          <span class="analytics-stat-label">${i18n.translate("module.analytics.admin.stat.enabled.users")}</span>
        </div>
        <div class="analytics-stat-card analytics-stat-card--attention">
          <span class="analytics-stat-value">${metrics.dormantUsers30d}</span>
          <span class="analytics-stat-label">${i18n.translate("module.analytics.admin.stat.dormant.30d")}</span>
        </div>
        <div class="analytics-stat-card">
          <span class="analytics-stat-value">${metrics.activeUsers7d}</span>
          <span class="analytics-stat-label">${i18n.translate("module.analytics.admin.stat.active.7d")}</span>
        </div>
        <div class="analytics-stat-card">
          <span class="analytics-stat-value">${metrics.newUsersDays}</span>
          <span class="analytics-stat-label">${newUsersDaysLabel}</span>
        </div>
      </div>
      ${allRoles.length > 0 ? `<div class="analytics-role-breakdown">${roleRows}</div>` : ""}
    `;
}

function buildEventSummary(summary, { i18n, escapeHtml }) {
    if (!summary || summary.total === 0) {
        return `<p class="analytics-empty">${i18n.translate("module.analytics.admin.events.empty")}</p>`;
    }
    const peak = Math.max(...summary.byType.map((item) => item.count), 1);
    const rows = summary.byType
        .slice(0, 8)
        .map(
            (item) => `
      <div class="analytics-event-type-row">
        <span>${escapeHtml(item.type)}</span>
        <div class="analytics-event-type-track"><span style="width:${(item.count / peak) * 100}%"></span></div>
        <strong>${item.count}</strong>
      </div>
    `,
        )
        .join("");
    return `
      <div class="analytics-summary-totals">
        <span><strong>${summary.total}</strong> ${i18n.translate("module.analytics.admin.events.total")}</span>
        <span><strong>${summary.uniqueActors}</strong> ${i18n.translate("module.analytics.admin.events.unique.actors")}</span>
      </div>
      <div class="analytics-event-types">${rows}</div>
    `;
}

function buildEventsSection(events, { i18n, escapeHtml, formatTimestamp }) {
    if (!events.length) {
        return `<p class="analytics-empty">${i18n.translate("module.analytics.admin.events.empty")}</p>`;
    }

    const rows = events
        .map((event) => {
            const timestamp = formatDateTime(
                event.created_at,
                formatTimestamp,
                i18n.translate("module.analytics.admin.events.unknown.time"),
            );
            const accountLabel = event.account_id
                ? escapeHtml(String(event.account_id))
                : i18n.translate("module.analytics.admin.events.system");
            return `
          <tr class="analytics-events-row">
            <td class="analytics-events-cell analytics-events-cell--type">${escapeHtml(event.event_type)}</td>
            <td class="analytics-events-cell analytics-events-cell--actor">${accountLabel}</td>
            <td class="analytics-events-cell analytics-events-cell--time">${escapeHtml(timestamp)}</td>
          </tr>
        `;
        })
        .join("");

    return `
      <table class="analytics-events-table">
        <thead>
          <tr>
            <th class="analytics-events-cell">${i18n.translate("module.analytics.admin.events.col.type")}</th>
            <th class="analytics-events-cell">${i18n.translate("module.analytics.admin.events.col.actor")}</th>
            <th class="analytics-events-cell">${i18n.translate("module.analytics.admin.events.col.time")}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
}

/**
 * Analytics admin section for the Administration page.
 *
 * Displays user activity metrics (total users, active users, registration
 * trends) derived from public account facts, plus a log of custom analytics
 * events. Supports time-range filtering.
 *
 * Exports createAdminSection which returns an admin section descriptor
 * consumed by the administration page.
 *
 * @param {object} deps
 * @param {object} deps.i18n - i18n instance for resolving string keys
 * @param {Function} deps.apiFetch - authenticated fetch helper
 * @param {Function} deps.escapeHtml - HTML-escape utility
 * @param {Function} deps.showToast - toast notification helper
 * @param {Function} [deps.formatTimestamp] - host timestamp formatting helper
 * @returns {{ id: string, label: string, dataReady: Promise<void>, subComposerOptions: object }}
 */
export async function createAdminSection({
    i18n: hostI18n,
    apiFetch,
    escapeHtml,
    showToast,
    formatTimestamp,
}) {
    const i18n = normalizeTranslationResolver(hostI18n);
    const { ensurePageStylesheet } = await importReuseModule("page-styles.js");
    await ensurePageStylesheet(
        "/static/modules/analytics/styles/admin-section.css",
    );
    let metricsData = null;
    let seriesData = [];
    let eventsData = [];
    let eventSummaryData = null;
    let activeDays = 30;
    let isLoading = false;

    let statsElement = null;
    let chartElement = null;
    let eventsElement = null;
    let eventSummaryElement = null;
    let applyButton = null;
    let sectionController;

    async function fetchData(days, signal) {
        const results = await Promise.allSettled([
            apiFetch(`/api/v1/modules/analytics/metrics?days=${days}`, {
                signal,
            }),
            apiFetch(`/api/v1/modules/analytics/series?days=${days}`, {
                signal,
            }),
            apiFetch("/api/v1/modules/analytics/activity-log?limit=20", {
                signal,
            }),
            apiFetch(`/api/v1/modules/analytics/type-summary?days=${days}`, {
                signal,
            }),
        ]);
        if (
            results.some(
                (result) => result.status === "rejected" || !result.value?.ok,
            )
        )
            throw new Error("analytics_request_failed");
        const [metrics, series, events, summary] = await Promise.all(
            results.map((result) => result.value.json()),
        );
        signal?.throwIfAborted();
        metricsData = metrics.data ?? null;
        seriesData = series.data ?? [];
        eventsData = events.data ?? [];
        eventSummaryData = summary.data ?? null;
    }

    function reportFailure(error) {
        uiCtx.capabilities.get("ui:log")?.(
            "error",
            "Analytics data loading failed.",
            {
                component: "analytics",
                operation: "loadReports",
                errorName: error.name,
            },
        );
        showToast(i18n.translate("module.analytics.admin.fetch.failed"), {
            variant: "error",
        });
    }

    const dataReady = fetchData(activeDays).catch(reportFailure);

    function renderStats() {
        return buildStatCards(metricsData, { i18n });
    }

    function renderChart() {
        return buildBarChart(seriesData, { i18n, escapeHtml });
    }

    function renderEvents() {
        return buildEventsSection(eventsData, {
            i18n,
            escapeHtml,
            formatTimestamp,
        });
    }

    function renderEventSummary() {
        return buildEventSummary(eventSummaryData, { i18n, escapeHtml });
    }

    function updateView() {
        if (statsElement instanceof HTMLElement) {
            statsElement.innerHTML = renderStats();
        }
        if (chartElement instanceof HTMLElement) {
            chartElement.innerHTML = renderChart();
        }
        if (eventsElement instanceof HTMLElement) {
            eventsElement.innerHTML = renderEvents();
        }
        if (eventSummaryElement instanceof HTMLElement) {
            eventSummaryElement.innerHTML = renderEventSummary();
        }
    }

    function bindSection(rootElement) {
        unbindSection();
        const controller = new AbortController();
        sectionController = controller;
        statsElement = rootElement.querySelector(".analytics-stats");
        chartElement = rootElement.querySelector(".analytics-chart-wrap");
        eventsElement = rootElement.querySelector(".analytics-events-wrap");
        eventSummaryElement = rootElement.querySelector(
            ".analytics-event-summary-wrap",
        );
        applyButton = rootElement.querySelector(".analytics-apply");

        const rangeSelect = rootElement.querySelector(
            '[name="analyticsRange"]',
        );

        if (rangeSelect instanceof HTMLSelectElement) {
            rangeSelect.value = String(activeDays);
        }

        if (applyButton instanceof HTMLButtonElement) {
            const button = applyButton;
            controller.signal.addEventListener(
                "abort",
                () => {
                    button.disabled = false;
                    if (rangeSelect instanceof HTMLSelectElement)
                        rangeSelect.disabled = false;
                },
                { once: true },
            );
            button.addEventListener(
                "click",
                async () => {
                    if (isLoading) return;
                    const days =
                        rangeSelect instanceof HTMLSelectElement
                            ? parseDays(rangeSelect.value, 30)
                            : activeDays;
                    isLoading = true;
                    button.disabled = true;
                    if (rangeSelect instanceof HTMLSelectElement)
                        rangeSelect.disabled = true;
                    try {
                        await fetchData(days, controller.signal);
                        controller.signal.throwIfAborted();
                        activeDays = days;
                        updateView();
                        rootElement
                            .querySelector(".analytics-filter-row")
                            ?.dispatchEvent(
                                new CustomEvent("analytics:reportUpdated", {
                                    detail: { days },
                                }),
                            );
                    } catch (error) {
                        if (!controller.signal.aborted) reportFailure(error);
                    } finally {
                        if (sectionController === controller) {
                            isLoading = false;
                            button.disabled = false;
                            if (rangeSelect instanceof HTMLSelectElement)
                                rangeSelect.disabled = false;
                        }
                    }
                },
                { signal: controller.signal },
            );
        }
    }

    function unbindSection() {
        sectionController?.abort();
        sectionController = undefined;
        isLoading = false;
        statsElement = null;
        chartElement = null;
        eventsElement = null;
        eventSummaryElement = null;
        applyButton = null;
    }

    return {
        id: "analytics",
        label: i18n.translate("module.analytics.admin.label"),
        dataReady,
        subComposerOptions: {
            allowCustomization: false,
            preferenceKey: "administration-analytics-layout",
            heading: i18n.translate("module.analytics.admin.heading"),
            elements: [
                {
                    id: "analytics-content",
                    label: i18n.translate("module.analytics.admin.label"),
                    pinned: true,
                    render: () => `
                      <section class="analytics-panel">
                        <div class="analytics-filter-row">
                          <label class="analytics-filter">
                            ${i18n.translate("module.analytics.admin.filter.time.range")}
                            <select name="analyticsRange" class="theme-select">
                              <option value="7">${i18n.translate("module.analytics.admin.filter.days.7")}</option>
                              <option value="30">${i18n.translate("module.analytics.admin.filter.days.30")}</option>
                              <option value="90">${i18n.translate("module.analytics.admin.filter.days.90")}</option>
                            </select>
                          </label>
                          <button type="button" class="btn-confirm btn-animated analytics-apply">
                            ${i18n.translate("ui.reuse.refresh")}
                          </button>
                        </div>
                        <div class="analytics-stats">${renderStats()}</div>
                        <div class="analytics-chart-section">
                          <h4 class="analytics-chart-title">${i18n.translate("module.analytics.admin.chart.registrations.title")}</h4>
                          <div class="analytics-chart-wrap">${renderChart()}</div>
                        </div>
                        <div class="analytics-events-section">
                          <h4 class="analytics-events-title">${i18n.translate("module.analytics.admin.events.summary.title")}</h4>
                          <div class="analytics-event-summary-wrap">${renderEventSummary()}</div>
                        </div>
                        <div class="analytics-events-section">
                          <h4 class="analytics-events-title">${i18n.translate("module.analytics.admin.events.title")}</h4>
                          <div class="analytics-events-wrap">${renderEvents()}</div>
                        </div>
                      </section>
                    `,
                },
            ],
            onRender: (rootElement) => {
                bindSection(rootElement);
            },
            onUnmount: () => {
                unbindSection();
            },
        },
    };
}
