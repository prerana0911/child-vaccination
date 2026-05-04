import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface ICompany {
  id?: number;
  name: string;
  logoUrl: string;
}

@Injectable({
  providedIn: 'root'
})

export class CompanyService {
    private apiurl=`${API_BASE_URL}/company`;
    constructor(private http:HttpClient) { }
     
    getAll():Observable<ICompany[]>{
      return this.http.get<ICompany[]>(this.apiurl);
    }

    add(company:ICompany):Observable<ICompany>{
      return this.http.post<ICompany>(this.apiurl,company);
    }

     update(id:number,company:ICompany):Observable<ICompany>{
      return this.http.put<ICompany>(`${this.apiurl}/${id}`,company);
    }

    delete(id:number):Observable<String>{
      return this.http.delete<String>(`${this.apiurl}/${id}`);
    }
  
}
