import { Panel } from './Panel';
import type { MarketData, CryptoData } from '@/types';
import { formatPrice, formatChange, getChangeClass, getHeatmapClass } from '@/utils';
import { escapeHtml } from '@/utils/sanitize';

export class MarketPanel extends Panel {
  constructor() {
    super({ id: 'markets', title: 'Markets' });
  }

  public renderMarkets(data: MarketData[]): void {
    if (data.length === 0) {
      this.showError('Failed to load market data');
      return;
    }

    const html = data
      .map(
        (stock) => {
          const priceStr = stock.price != null ? formatPrice(stock.price) : '—';
          const changeStr = stock.change != null ? formatChange(stock.change) : '—';
          const changeClass = stock.change != null ? getChangeClass(stock.change) : '';
          return `
      <div class="market-item">
        <div class="market-info">
          <span class="market-name">${escapeHtml(stock.name)}</span>
          <span class="market-symbol">${escapeHtml(stock.display)}</span>
        </div>
        <div class="market-data">
          <span class="market-price">${priceStr}</span>
          <span class="market-change ${changeClass}">${changeStr}</span>
        </div>
      </div>
    `;
        }
      )
      .join('');

    this.setContent(html);
  }
}

export class HeatmapPanel extends Panel {
  constructor() {
    super({ id: 'heatmap', title: 'Sector Heatmap' });
  }

  public renderHeatmap(data: Array<{ name: string; change: number | null }>): void {
    if (data.length === 0) {
      this.showError('Failed to load sector data');
      return;
    }

    const html =
      '<div class="heatmap">' +
      data
        .map(
          (sector) => {
            const changeClass = sector.change != null ? getHeatmapClass(sector.change) : '';
            const changeStr = sector.change != null ? formatChange(sector.change) : '—';
            const changeNumClass = sector.change != null ? getChangeClass(sector.change) : '';
            return `
        <div class="heatmap-cell ${changeClass}">
          <div class="sector-name">${escapeHtml(sector.name)}</div>
          <div class="sector-change ${changeNumClass}">${changeStr}</div>
        </div>
      `;
          }
        )
        .join('') +
      '</div>';

    this.setContent(html);
  }
}

export class CommoditiesPanel extends Panel {
  constructor() {
    super({ id: 'commodities', title: 'Commodities / VIX' });
  }

  public renderCommodities(data: Array<{ display: string; price: number | null; change: number | null }>): void {
    if (data.length === 0) {
      this.showError('Failed to load commodities');
      return;
    }

    const html =
      '<div class="commodities-grid">' +
      data
        .map(
          (c) => {
            const priceStr = c.price != null ? formatPrice(c.price) : '—';
            const changeStr = c.change != null ? formatChange(c.change) : '—';
            const changeClass = c.change != null ? getChangeClass(c.change) : '';
            return `
        <div class="commodity-item">
          <div class="commodity-name">${escapeHtml(c.display)}</div>
          <div class="commodity-price">${priceStr}</div>
          <div class="commodity-change ${changeClass}">${changeStr}</div>
        </div>
      `;
          }
        )
        .join('') +
      '</div>';

    this.setContent(html);
  }
}

export class CryptoPanel extends Panel {
  constructor() {
    super({ id: 'crypto', title: 'Crypto' });
  }

  public renderCrypto(data: CryptoData[]): void {
    if (data.length === 0) {
      this.showError('Failed to load crypto data');
      return;
    }

    const html = data
      .map(
        (coin) => {
          const isPlaceholder = coin.price === 0 && coin.change === 0;
          const priceStr = isPlaceholder ? '—' : `$${coin.price.toLocaleString()}`;
          const changeStr = isPlaceholder ? '—' : formatChange(coin.change);
          const changeClass = isPlaceholder ? '' : getChangeClass(coin.change);
          return `
      <div class="market-item">
        <div class="market-info">
          <span class="market-name">${escapeHtml(coin.name)}</span>
          <span class="market-symbol">${escapeHtml(coin.symbol)}</span>
        </div>
        <div class="market-data">
          <span class="market-price">${priceStr}</span>
          <span class="market-change ${changeClass}">${changeStr}</span>
        </div>
      </div>
    `;
        }
      )
      .join('');

    this.setContent(html);
  }
}
