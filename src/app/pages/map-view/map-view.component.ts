import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { LucideAngularModule, MapPin } from 'lucide-angular';

declare const L: any;

interface Parcelle {
  id: number; name: string; surface: string; type: string;
  humidity: number; temp: number; lat: number; lng: number; status: string;
}

@Component({
  selector: 'app-map-view',
  standalone: true,
  imports: [NgClass, RouterLink, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './map-view.component.html',
})
export class MapViewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;

  readonly MapPinIcon = MapPin;

  selected: number | null = null;
  private map: any = null;

  parcelles: Parcelle[] = [
    { id: 1, name: 'Parcelle Nord', surface: '2.5 ha', type: 'Maraîchage', humidity: 65, temp: 32, lat: 36.72, lng: 3.05, status: 'ok' },
    { id: 2, name: 'Oliveraie Est', surface: '4.0 ha', type: 'Oliviers', humidity: 38, temp: 35, lat: 36.73, lng: 3.08, status: 'warning' },
    { id: 3, name: 'Champ de Blé', surface: '6.2 ha', type: 'Blé dur', humidity: 42, temp: 37, lat: 36.71, lng: 3.02, status: 'critical' },
    { id: 4, name: 'Jardin Légumes', surface: '1.8 ha', type: 'Légumes', humidity: 78, temp: 30, lat: 36.74, lng: 3.06, status: 'ok' },
  ];

  get selectedParcelle(): Parcelle | null {
    return this.parcelles.find(p => p.id === this.selected) || null;
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    if (typeof L === 'undefined') return;
    this.map = L.map(this.mapContainer.nativeElement).setView([36.72, 3.05], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.parcelles.forEach(p => {
      const color = p.humidity < 50 ? '#ef4444' : '#16a34a';
      const circle = L.circleMarker([p.lat, p.lng], {
        radius: 16, fillColor: color, color: '#fff',
        weight: 2, opacity: 1, fillOpacity: 0.8
      }).addTo(this.map);
      circle.bindPopup(`<b>${p.name}</b><br>Humidité: ${p.humidity}%<br>Temp: ${p.temp}°C`);
      circle.on('click', () => { this.selected = p.id; });
    });
  }

  selectParcelle(id: number): void {
    this.selected = id;
    const p = this.parcelles.find(x => x.id === id);
    if (p && this.map) {
      this.map.setView([p.lat, p.lng], 15, { animate: true });
    }
  }

  ngOnDestroy(): void {
    if (this.map) { this.map.remove(); }
  }
}
