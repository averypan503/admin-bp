import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root'})

export class HttpService {
    private http = inject(HttpClient);
    private baseUrl = '/api/v1'

    get<T>(url: string, params?: Record<string, any>): Observable<T> {
        return this.http.get<T>(`${this.baseUrl}/${url}`,
            {params: params ? new HttpParams({fromObject: params}) : undefined}
        );
    }

    post<T>(url: string, data: any): Observable<T> {
        return this.http.post<T>(`${this.baseUrl}/${url}`, data);
    }

    put<T>(url: string, data: any): Observable<T> {
        return this.http.put<T>(`${this.baseUrl}/${url}`, data);
    }

    delete<T>(url: string): Observable<T> {
        return this.http.delete<T>(`${this.baseUrl}/${url}`);
    }
}