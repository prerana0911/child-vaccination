import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICity{
  id?:number;
  name:string;
}


@Injectable({
  providedIn: 'root'
})
export class CityService {

   private baseUrl = `${API_BASE_URL}/cities`;

  constructor(private http:HttpClient){}

  getAll():Observable<ICity[]>{
      return this.http.get<ICity[]>(this.baseUrl);
  
    }
  add(city: ICity): Observable<ICity> {
      return this.http.post<ICity>(this.baseUrl, city);
    }
    update(id: number, city: ICity): Observable<ICity> {
        return this.http.put<ICity>(`${this.baseUrl}/${id}`, city);
      }
       delete(id: number): Observable<String> {
        return this.http.delete<String>(`${this.baseUrl}/${id}`);
      }

}
