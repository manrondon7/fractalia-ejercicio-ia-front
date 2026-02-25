import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Item, ItemHistory, ItemsResponse, MarketAlertsResponse } from '../models/market.model';

@Injectable({
    providedIn: 'root'
})
export class MarketService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getItems(): Observable<Item[]> {
        return this.http.get<ItemsResponse>(`${this.apiUrl}/items`).pipe(
            map(response => response.items)
        );
    }

    getItemDetails(id: string): Observable<Item> {
        return this.http.get<Item>(`${this.apiUrl}/items/${id}`);
    }

    getItemHistory(id: string): Observable<ItemHistory> {
        return this.http.get<ItemHistory>(`${this.apiUrl}/items/${id}/history`);
    }

    getAlerts(): Observable<MarketAlertsResponse> {
        return this.http.get<MarketAlertsResponse>(`${this.apiUrl}/alerts`);
    }

    triggerScrape(): Observable<any> {
        return this.http.post(`${this.apiUrl}/items/scrape`, {});
    }
}
