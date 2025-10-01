import { Component, Inject, inject, OnInit } from '@angular/core';
import { RouteConfigLoadEnd, Router } from '@angular/router';
import { OpenWeatherService } from '../../services/open-weather.services';
import { WeatherResponse } from '../models/weather-response.model';
import { toSignal, ToSignalOptions } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { DecimalPipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-clima',
  standalone: true,
  imports: [DecimalPipe, TitleCasePipe],
  templateUrl: './clima.component.html',
  styleUrls: ['./clima.component.scss']
})
export class ClimaComponent {

  navegador = inject(Router);
  openWeather = inject(OpenWeatherService);
  dadosClima = toSignal <WeatherResponse | null>(
     this.openWeather.buscarInfoClimaCidadeAtual()
     .pipe(
      catchError(err => {
        console.error('erro ao buscar dados do clima', err);
        return of(null);
      })
     ),
     {initialValue:null}
  );

  constructor() { }

  navegarParaTeladePesquisa() {
    this.navegador.navigate(['/pesquisa']);
  }
}
