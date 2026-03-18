import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import { LucideAngularModule, Sun, Cloud, CloudRain, CloudSun, Droplets, Wind, Thermometer, Eye, Gauge, Sunrise, Sunset, TrendingUp, TrendingDown } from 'lucide-angular';

interface CountryWeather {
  lat: number; lng: number; temp: number; humidity: number; wind: string;
  pressure: string; visibility: string; feelsLike: number; uv: number;
  dewPoint: number; sunrise: string; sunset: string; description: string;
}

@Component({
  selector: 'app-meteo',
  standalone: true,
  imports: [NgClass, FormsModule, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './meteo.component.html',
})
export class MeteoComponent implements OnInit, OnDestroy {
  readonly SunIcon = Sun;
  readonly CloudIcon = Cloud;
  readonly CloudRainIcon = CloudRain;
  readonly CloudSunIcon = CloudSun;
  readonly DropletsIcon = Droplets;
  readonly WindIcon = Wind;
  readonly ThermometerIcon = Thermometer;
  readonly EyeIcon = Eye;
  readonly GaugeIcon = Gauge;
  readonly SunriseIcon = Sunrise;
  readonly SunsetIcon = Sunset;
  readonly TrendingUpIcon = TrendingUp;
  readonly TrendingDownIcon = TrendingDown;

  selectedCountry = 'Algérie';
  currentTime = new Date();
  private timer: any;

  countries = Object.keys({
    'Algérie': true, 'Tunisie': true, 'Maroc': true,
    'France': true, 'Egypte': true, 'Espagne': true,
  });

  countriesData: Record<string, CountryWeather> = {
    'Algérie': { lat: 36.725, lng: 3.05, temp: 25, humidity: 74, wind: '18 km/h', pressure: '1019', visibility: '4 km', feelsLike: 27, uv: 7, dewPoint: 18, sunrise: '06:32', sunset: '19:45', description: 'Partiellement nuageux' },
    'Tunisie': { lat: 36.8, lng: 10.18, temp: 28, humidity: 65, wind: '12 km/h', pressure: '1015', visibility: '6 km', feelsLike: 30, uv: 8, dewPoint: 20, sunrise: '06:15', sunset: '19:30', description: 'Ensoleillé' },
    'Maroc':   { lat: 33.97, lng: -6.85, temp: 22, humidity: 70, wind: '15 km/h', pressure: '1020', visibility: '5 km', feelsLike: 23, uv: 6, dewPoint: 16, sunrise: '06:45', sunset: '19:50', description: 'Nuageux' },
    'France':  { lat: 48.85, lng: 2.35,  temp: 14, humidity: 82, wind: '22 km/h', pressure: '1013', visibility: '8 km', feelsLike: 11, uv: 3, dewPoint: 10, sunrise: '07:15', sunset: '19:20', description: 'Pluie légère' },
    'Egypte':  { lat: 30.04, lng: 31.24, temp: 33, humidity: 40, wind: '10 km/h', pressure: '1012', visibility: '7 km', feelsLike: 36, uv: 10, dewPoint: 15, sunrise: '05:50', sunset: '18:30', description: 'Ensoleillé' },
    'Espagne': { lat: 40.42, lng: -3.7,  temp: 19, humidity: 55, wind: '14 km/h', pressure: '1018', visibility: '10 km', feelsLike: 18, uv: 5, dewPoint: 12, sunrise: '07:00', sunset: '20:10', description: 'Clair' },
  };

  weekForecast = [
    { day: 'Lun', high: 28, low: 18, icon: 'sun', rain: 0 },
    { day: 'Mar', high: 26, low: 17, icon: 'cloud-sun', rain: 10 },
    { day: 'Mer', high: 24, low: 16, icon: 'cloud', rain: 30 },
    { day: 'Jeu', high: 22, low: 15, icon: 'cloud-rain', rain: 70 },
    { day: 'Ven', high: 20, low: 14, icon: 'cloud-rain', rain: 50 },
    { day: 'Sam', high: 23, low: 15, icon: 'cloud-sun', rain: 15 },
    { day: 'Dim', high: 25, low: 16, icon: 'sun', rain: 5 },
  ];

  rainfallData = [
    { month: 'Jan', val: 65 }, { month: 'Fév', val: 55 }, { month: 'Mar', val: 45 },
    { month: 'Avr', val: 35 }, { month: 'Mai', val: 20 }, { month: 'Jun', val: 5 },
    { month: 'Jul', val: 2  }, { month: 'Aoû', val: 5  }, { month: 'Sep', val: 25 },
    { month: 'Oct', val: 45 }, { month: 'Nov', val: 60 }, { month: 'Déc', val: 70 },
  ];

  get info(): CountryWeather { return this.countriesData[this.selectedCountry]; }
  get dayName(): string { return this.currentTime.toLocaleDateString('fr-FR', { weekday: 'long' }); }
  get maxRain(): number { return Math.max(...this.rainfallData.map(d => d.val)); }
  getRainBarH(val: number): string { return `${(val / this.maxRain) * 120}px`; }

  getTips(): { title: string; tip: string; warn: boolean }[] {
    return [
      { title: 'Irrigation', tip: this.info.temp > 30 ? 'Arrosez tôt le matin pour minimiser l\'évaporation' : 'Conditions idéales pour l\'irrigation régulière', warn: this.info.temp > 30 },
      { title: 'Récolte', tip: this.info.humidity > 70 ? 'Risque d\'humidité élevée, retarder la récolte' : 'Bonnes conditions pour la récolte', warn: this.info.humidity > 70 },
      { title: 'Protection', tip: this.info.uv > 7 ? 'Fort indice UV — protéger les cultures sensibles' : 'Conditions normales pour les cultures', warn: this.info.uv > 7 },
    ];
  }

  ngOnInit(): void {
    this.timer = setInterval(() => { this.currentTime = new Date(); }, 60000);
  }
  ngOnDestroy(): void { clearInterval(this.timer); }
}
