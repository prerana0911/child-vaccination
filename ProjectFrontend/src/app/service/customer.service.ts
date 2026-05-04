import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICustomer{
  id? : number;
  name : string;
  email: string;
  contact : number;
  address: string;
  city : string;
  password :string;
}
export interface ILogin{
  email:string;
  password:string;
}
@Injectable({
  providedIn: 'root'
})
export class CutomerService {

 
  private apiUrl = `${API_BASE_URL}/customers`

  constructor(private http:HttpClient){}
  
  register(customer:ICustomer):Observable<ICustomer>{
     return this.http.post<ICustomer>(`${this.apiUrl}/register`,customer)

  }
   login(request:ILogin):Observable<ICustomer>{
    return this.http.post<ICustomer>(`${this.apiUrl}/login`,request)
  }
   //child
  addChild(customerId: number, data: any): Observable<any> {
  return this.http.post(`${API_BASE_URL}/child/add/${customerId}`, data);
}
getChildren(customerId: number): Observable<any> {
  return this.http.get(`${API_BASE_URL}/child/customer/${customerId}`);
}
getChildById(id: number): Observable<any> {
  return this.http.get(`${API_BASE_URL}/child/${id}`);
}
updateChild(id: number, data: any): Observable<any> {
  return this.http.put(`${API_BASE_URL}/child/update/${id}`, data);
}

deleteChild(id: number): Observable<any> {
  return this.http.delete( `${API_BASE_URL}/child/delete/${id}`,
    { responseType: 'text' as 'json' }
  );
}

}


