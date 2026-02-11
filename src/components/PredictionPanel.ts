import { Panel } from './Panel';
import type { PredictionMarket } from '@/types';
import { escapeHtml } from '@/utils/sanitize';

export class PredictionPanel extends Panel {
  private lastPredictions: PredictionMarket[] = [];
  private filterInput: HTMLInputElement | null = null;

  constructor() {
    super({
      id: 'polymarket',
      title: 'Prediction Markets',
      infoTooltip: `<strong>Prediction Markets</strong>
        Real-money forecasting markets:
        <ul>
          <li>Prices reflect crowd probability estimates</li>
          <li>Higher volume = more reliable signal</li>
          <li>Geopolitical and current events focus</li>
        </ul>
        Source: Polymarket (polymarket.com)`,
    });
    this.createFilterInput();
  }

  private createFilterInput(): void {
    this.filterInput = document.createElement('input');
    this.filterInput.type = 'search';
    this.filterInput.placeholder = 'Filter by title…';
    this.filterInput.className = 'panel-filter-input';
    this.filterInput.setAttribute('aria-label', 'Filter predictions');
    this.element.insertBefore(this.filterInput, this.content);
    this.filterInput.addEventListener('input', () => this.applyFilter());
  }

  private applyFilter(): void {
    const q = this.filterInput?.value?.trim().toLowerCase() ?? '';
    const data = q ? this.lastPredictions.filter((p) => p.title.toLowerCase().includes(q)) : this.lastPredictions;
    if (data.length === 0 && this.lastPredictions.length > 0) {
      this.setContent('<div class="panel-filter-empty">No results for this filter.</div>');
      return;
    }
    if (data.length === 0) return;
    this.setContent(this.buildPredictionsHtml(data));
  }

  private formatVolume(volume?: number): string {
    if (!volume) return '';
    if (volume >= 1_000_000) return `$${(volume / 1_000_000).toFixed(1)}M`;
    if (volume >= 1_000) return `$${(volume / 1_000).toFixed(0)}K`;
    return `$${volume.toFixed(0)}`;
  }

  private buildPredictionsHtml(data: PredictionMarket[]): string {
    const header = '<div class="predictions-list-header">By volume</div>';
    return header + data
      .map((p) => {
        const yesPercent = Math.round(p.yesPrice);
        const noPercent = 100 - yesPercent;
        const volumeStr = this.formatVolume(p.volume);

        const titleHtml = p.url
          ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener" class="prediction-question prediction-link">${escapeHtml(p.title)}</a>`
          : `<div class="prediction-question">${escapeHtml(p.title)}</div>`;

        return `
      <div class="prediction-item">
        ${titleHtml}
        ${volumeStr ? `<div class="prediction-volume">Vol: ${volumeStr}</div>` : ''}
        <div class="prediction-bar">
          <div class="prediction-yes" style="width: ${yesPercent}%">
            <span class="prediction-label">Yes ${yesPercent}%</span>
          </div>
          <div class="prediction-no" style="width: ${noPercent}%">
            <span class="prediction-label">No ${noPercent}%</span>
          </div>
        </div>
      </div>
    `;
      })
      .join('');
  }

  public renderPredictions(data: PredictionMarket[]): void {
    this.lastPredictions = data;
    if (data.length === 0) {
      this.showError('Failed to load predictions');
      return;
    }
    this.setContent(this.buildPredictionsHtml(data));
  }
}
