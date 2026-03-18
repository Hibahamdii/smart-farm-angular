import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { StatCardComponent } from '../../components/dashboard/stat-card.component';
import { AlertItemComponent } from '../../components/dashboard/alert-item.component';
import {
  LucideAngularModule, Search, Droplets, Wind, Gauge, Sun, Cloud, CloudRain, CloudSun,
  Eye, Sprout, Bell, ArrowRight, Zap, TrendingUp, TrendingDown, Thermometer,
  AlertTriangle, CheckCircle2, Activity
} from 'lucide-angular';

interface Parcelle {
  id: number; name: string; surface: string; type: string;
  humidity: number; temp: number; lat: number; lng: number; status: string;
}
interface Alert { id: number; type: 'warning' | 'critical' | 'info'; message: string; time: string; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NgClass, NgStyle, FormsModule, DashboardLayoutComponent, StatCardComponent, AlertItemComponent, LucideAngularModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  readonly SearchIcon = Search;
  readonly DropletsIcon = Droplets;
  readonly WindIcon = Wind;
  readonly GaugeIcon = Gauge;
  readonly SunIcon = Sun;
  readonly CloudIcon = Cloud;
  readonly CloudRainIcon = CloudRain;
  readonly CloudSunIcon = CloudSun;
  readonly EyeIcon = Eye;
  readonly SproutIcon = Sprout;
  readonly BellIcon = Bell;
  readonly ArrowRightIcon = ArrowRight;
  readonly ZapIcon = Zap;
  readonly TrendingUpIcon = TrendingUp;
  readonly TrendingDownIcon = TrendingDown;
  readonly ThermometerIcon = Thermometer;
  readonly AlertTriangleIcon = AlertTriangle;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly ActivityIcon = Activity;

  searchQuery = '';

  parcelles: Parcelle[] = [
    { id: 1, name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage', humidity: 65, temp: 32, lat: 36.72, lng: 3.05, status: 'ok' },
    { id: 2, name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers', humidity: 38, temp: 35, lat: 36.73, lng: 3.08, status: 'warning' },
    { id: 3, name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur', humidity: 42, temp: 37, lat: 36.71, lng: 3.02, status: 'critical' },
    { id: 4, name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes', humidity: 78, temp: 30, lat: 36.74, lng: 3.06, status: 'ok' },
  ];

  recentAlerts: Alert[] = [
    { id: 1, type: 'warning', message: 'Humidité faible — Oliveraie Est (38%)', time: 'Il y a 2h' },
    { id: 2, type: 'critical', message: 'Température élevée — Champ de Blé (37°C)', time: 'Il y a 3h' },
    { id: 3, type: 'info', message: 'Irrigation terminée — Jardin Légumes', time: 'Il y a 5h' },
  ];

  forecast = [
    { day: 'SAM', temp: 10, icon: 'cloud-sun' },
    { day: 'DIM', temp: 15, icon: 'cloud' },
    { day: 'LUN', temp: 11, icon: 'cloud-rain' },
    { day: 'MAR', temp: 10, icon: 'cloud-rain' },
    { day: 'MER', temp: 12, icon: 'cloud-sun' },
    { day: 'JEU', temp: 10, icon: 'cloud' },
  ];

  weeklyHumidity = [
    { day: 'Lun', p1: 70, p2: 42, p3: 48, p4: 80 },
    { day: 'Mar', p1: 68, p2: 40, p3: 45, p4: 78 },
    { day: 'Mer', p1: 65, p2: 38, p3: 42, p4: 75 },
    { day: 'Jeu', p1: 62, p2: 36, p3: 40, p4: 77 },
    { day: 'Ven', p1: 60, p2: 35, p3: 38, p4: 72 },
    { day: 'Sam', p1: 58, p2: 33, p3: 42, p4: 78 },
    { day: 'Dim', p1: 65, p2: 38, p3: 45, p4: 80 },
  ];

  systemStatus = [
    { label: 'Système', status: 'Actif', icon: 'zap', color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Capteurs', status: '4/4 OK', icon: 'activity', color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Économie', status: '-32%', icon: 'trending-down', color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Score', status: '7.5/10', icon: 'trending-up', color: 'text-warning', bg: 'bg-warning/10' },
  ];

  get filteredParcelles(): Parcelle[] {
    if (!this.searchQuery) return this.parcelles;
    const q = this.searchQuery.toLowerCase();
    return this.parcelles.filter(p => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q));
  }

  get avgHumidity(): number {
    return Math.round(this.parcelles.reduce((a, p) => a + p.humidity, 0) / this.parcelles.length);
  }

  get maxTemp(): number {
    return Math.max(...this.parcelles.map(p => p.temp));
  }

  getStatusClass(status: string): string {
    if (status === 'warning') return 'bg-warning/10 text-warning';
    if (status === 'critical') return 'bg-destructive/10 text-destructive';
    return 'bg-primary/10 text-primary';
  }

  getHumidityBarMaxH(data: { p1: number; p2: number; p3: number; p4: number }[]): number {
    return Math.max(...data.flatMap(d => [d.p1, d.p2, d.p3, d.p4]));
  }

  getBarH(val: number): string {
    const max = this.getHumidityBarMaxH(this.weeklyHumidity);
    return `${(val / max) * 100}%`;
  }
}
