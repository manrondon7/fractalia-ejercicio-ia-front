import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MarketService } from '../../services/market.service';
import { Item, ItemHistory } from '../../models/market.model';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  template: `
    <div class="grimoire-container">
      <!-- Header -->
      <header class="fantasy-header">
        <h1>Azeroth Market Watch</h1>
        <p class="subtitle">Monitor de Precios de la Casa de Subastas</p>
      </header>

      <!-- Search & Controls -->
      <div class="parchment controls-section">
        <div class="search-box">
          <label for="item-selector" class="fantasy-font">Selecciona un Objeto:</label>
          <select 
            id="item-selector" 
            class="grimoire-input" 
            [(ngModel)]="selectedItemId" 
            (change)="onItemSelect()">
            <option value="" disabled selected>-- Elige una reliquia --</option>
            <option *ngFor="let item of items()" [value]="item.id">
              {{ item.name }} ({{ item.current_price | number }}g)
            </option>
          </select>
          <button class="grimoire-button" (click)="refreshData()">Actualizar Mercado</button>
        </div>
      </div>

      <!-- Main Display -->
      <div class="parchment main-display" [class.alert-flash]="hasBigDrop()">
        
        @if (selectedItem()) {
          <div class="item-details">
            <div class="title-with-badge">
              <h2 [class]="selectedItem()?.rarity">{{ selectedItem()?.name }}</h2>
              @if (oracleStatus()) {
                <span class="oracle-badge" [class]="oracleStatus()?.class">
                  {{ oracleStatus()?.text }}
                </span>
              }
            </div>
            <div class="price-info">
              <p>Precio Actual: <span class="gold-text">{{ selectedItem()?.current_price | number }}g</span></p>
              <p>Promedio Histórico: <span class="avg-text">{{ calculatedAverage() | number:'1.0-2' }}g</span></p>
              <p class="drop-label" [class.danger]="hasBigDrop()">
                Cambio: {{ selectedItem()?.price_drop_percentage | number:'1.1-2' }}%
              </p>
            </div>
          </div>

          <!-- Chart -->
          <div class="chart-container">
            <canvas baseChart
              [data]="lineChartData"
              [options]="lineChartOptions"
              [type]="lineChartType">
            </canvas>
          </div>
          
          @if (hasBigDrop()) {
            <div class="alert-banner">
              <p>¡ALERTA DE OPORTUNIDAD! El precio ha caído drásticamente.</p>
            </div>
          }
        } @else {
          <div class="empty-state">
            <p>Consulta el antiguo registro de precios...</p>
            <img src="https://cdna.artstation.com/p/assets/images/images/013/852/434/large/mikhail-palamarchuk-book-icon-001.jpg?1541372832" alt="Grimoire Icon" style="width: 100px; opacity: 0.5; filter: sepia(1);">
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .fantasy-header {
      text-align: center;
      margin-bottom: 2rem;
      h1 { font-size: 3rem; }
      .subtitle { color: #d4af37; font-style: italic; }
    }

    .controls-section {
      margin-bottom: 1rem;
      .search-box {
        display: flex;
        gap: 1rem;
        align-items: center;
        flex-wrap: wrap;
      }
    }

    .main-display {
      min-height: 400px;
    }

    .item-details {
      margin-bottom: 2rem;
      border-bottom: 1px solid rgba(139, 69, 19, 0.3);
      padding-bottom: 1rem;

      .title-with-badge {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
      }

      h2 {
        margin: 0;
        font-size: 2rem;
        &.legendary { color: #ff8000; text-shadow: 0 0 10px rgba(255, 128, 0, 0.4); }
        &.epic { color: #a335ee; }
        &.rare { color: #0070dd; }
        &.uncommon { color: #1eff00; }
        &.common { color: #ffffff; }
      }

      .oracle-badge {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: bold;
        text-transform: uppercase;
        font-family: 'Cinzel', serif;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        border: 1px solid rgba(212, 175, 55, 0.3);
        
        &.ganga { background: #27ae60; color: white; border-color: #2ecc71; }
        &.inflado { background: #c0392b; color: white; border-color: #e74c3c; }
        &.estable { background: #7f8c8d; color: white; border-color: #95a5a6; }
      }

      .price-info {
        display: flex;
        gap: 2rem;
        font-size: 1.1rem;
        margin-top: 1rem;
      }
    }

    .gold-text { color: #d4af37; font-weight: bold; }
    .avg-text { color: #3b2a1a; font-style: italic; }
    .drop-label {
      &.danger { color: #c0392b; font-weight: bold; }
    }

    .chart-container {
      background: rgba(255, 255, 255, 0.05);
      padding: 1rem;
      border-radius: 8px;
    }

    .alert-banner {
      background: #d4af37;
      color: #1a120b;
      padding: 1rem;
      margin-top: 1rem;
      text-align: center;
      font-weight: bold;
      font-family: 'Cinzel', serif;
      box-shadow: 0 0 15px #d4af37;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 300px;
      gap: 1rem;
      color: rgba(59, 42, 26, 0.6);
      font-family: 'Cinzel', serif;
    }
  `]
})
export class DashboardComponent implements OnInit {
  items = signal<Item[]>([]);
  selectedItemId = '';
  selectedItem = signal<Item | null>(null);
  hasBigDrop = signal(false);
  calculatedAverage = signal<number | null>(null);

  // Oracle computed logic
  oracleStatus = computed(() => {
    const item = this.selectedItem();
    const avg = this.calculatedAverage();
    if (!item || avg === null) return null;

    const current = item.current_price;
    // Using a 1% margin for stability
    const threshold = avg * 0.01;

    if (current < avg - threshold) {
      return { text: '¡Ganga! (Comprar)', class: 'ganga' };
    } else if (current > avg + threshold) {
      return { text: 'Inflado (Vender)', class: 'inflado' };
    } else {
      return { text: 'Estable', class: 'estable' };
    }
  });

  // Chart Properties
  public lineChartData: ChartConfiguration['data'] = {
    datasets: [],
    labels: []
  };

  public lineChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: false,
        ticks: { color: '#3b2a1a' },
        grid: { color: 'rgba(139, 69, 19, 0.1)' }
      },
      x: {
        ticks: { color: '#3b2a1a' },
        grid: { display: false }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#2b1d14',
        titleFont: { family: 'Cinzel' },
        bodyFont: { family: 'Merriweather' }
      }
    }
  };

  public lineChartType: ChartType = 'line';

  constructor(private marketService: MarketService) { }

  ngOnInit() {
    this.refreshItems();
  }

  refreshItems() {
    this.marketService.getItems().subscribe(data => {
      this.items.set(data);
    });
  }

  onItemSelect() {
    const item = this.items().find(i => i.id === this.selectedItemId);
    if (item) {
      this.selectedItem.set(item);
      this.hasBigDrop.set(item.price_drop_percentage >= 20);
      this.loadHistory(item.id);
    }
  }

  loadHistory(id: string) {
    this.marketService.getItemHistory(id).subscribe(history => {
      // Logic to calculate average from history
      if (history.prices && history.prices.length > 0) {
        const total = history.prices.reduce((sum, p) => sum + p, 0);
        this.calculatedAverage.set(total / history.prices.length);
      } else {
        this.calculatedAverage.set(null);
      }

      this.lineChartData = {
        labels: history.labels.map(l => new Date(l).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
        datasets: [
          {
            data: history.prices,
            label: 'Precio (Oro)',
            backgroundColor: 'rgba(212, 175, 55, 0.2)',
            borderColor: '#d4af37',
            pointBackgroundColor: '#2b1d14',
            pointBorderColor: '#d4af37',
            fill: 'origin',
            tension: 0.4
          }
        ]
      };
    });
  }

  refreshData() {
    this.marketService.triggerScrape().subscribe(() => {
      this.refreshItems();
      if (this.selectedItemId) {
        // Find updated item
        this.marketService.getItems().subscribe(items => {
          this.items.set(items);
          const updatedItem = items.find(i => i.id === this.selectedItemId);
          if (updatedItem) {
            this.selectedItem.set(updatedItem);
            this.hasBigDrop.set(updatedItem.price_drop_percentage >= 20);
            this.loadHistory(updatedItem.id);
          }
        });
      }
    });
  }
}
