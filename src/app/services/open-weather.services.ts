import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WeatherResponse } from '../pages/models/weather-response.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
    })
    export class OpenWeatherService {
    private apiKey = '58c409e41d85f2bc29cb8919a1b9e90d';
    private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    private http = inject(HttpClient);


    constructor() {
      
     }


    buscarInfoClimaCidadeAtual(): Observable<WeatherResponse> {
        const urlCompleta =
            this.apiUrl + '?q=Dois%20Vizinhos&appid=' + this.apiKey + '&lang=pt_br&units=metric';

            return this.http.get<WeatherResponse>(urlCompleta);
    }
}