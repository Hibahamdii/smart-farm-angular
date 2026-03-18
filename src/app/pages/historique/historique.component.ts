import { Component } from '@angular/core';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';

interface WaterData { month: string; value: number; }
interface HumidityData { date: string; p1: number; p2: number; p3: number; p4: number; }

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [DashboardLayoutComponent],
  templateUrl: './historique.component.html',
})
export class HistoriqueComponent {
  waterData: WaterData[] = [
    { month: 'Jan', value: 320 }, { month: 'Fév', value: 280 }, { month: 'Mar', value: 450 },
    { month: 'Avr', value: 380 }, { month: 'Mai', value: 520 }, { month: 'Jun', value: 290 },
    { month: 'Jul', value: 180 }, { month: 'Aoû', value: 340 }, { month: 'Sep', value: 410 },
    { month: 'Oct', value: 350 }, { month: 'Nov', value: 300 }, { month: 'Déc', value: 260 },
  ];

  humidityHistory: HumidityData[] = [
    { date: '04/03', p1: 72, p2: 44, p3: 50, p4: 82 },
    { date: '05/03', p1: 70, p2: 42, p3: 48, p4: 80 },
    { date: '06/03', p1: 68, p2: 40, p3: 45, p4: 78 },
    { date: '07/03', p1: 65, p2: 38, p3: 42, p4: 75 },
    { date: '08/03', p1: 62, p2: 36, p3: 40, p4: 77 },
    { date: '09/03', p1: 60, p2: 35, p3: 38, p4: 72 },
    { date: '10/03', p1: 65, p2: 38, p3: 45, p4: 80 },
  ];

  stats = [
    { label: 'Eau totale ce mois', value: '4,200 L' },
    { label: 'Moyenne journalière', value: '420 L' },
    { label: 'Économies vs manuel', value: '-32%' },
    { label: 'Sessions irrigation', value: '28' },
  ];

  get maxWater(): number { return Math.max(...this.waterData.map(d => d.value)); }
  getBarHeight(val: number): string { return `${(val / this.maxWater) * 200}px`; }
}
