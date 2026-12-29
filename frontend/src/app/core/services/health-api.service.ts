import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiSuccessResponse } from './api.types';

export interface HealthData {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  timestamp: string;
  database: {
    connected: boolean;
    message: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class HealthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  getHealth(): Observable<ApiSuccessResponse<HealthData>> {
    return this.http.get<ApiSuccessResponse<HealthData>>(`${this.baseUrl}/health`);
  }
}
