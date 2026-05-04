import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IHospital {
  id?: number;
  name?: string;
  address?: string;
  contactNo?: string;
  email?: string;
  password?: string;
  cityId?: number;
  image?: string;
}
export interface ILogin {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class HospitalService {

   private apiURL=`${API_BASE_URL}/hospitals`
   constructor (private http:HttpClient){}

    register(data: IHospital): Observable<any> {
    return this.http.post(`${this.apiURL}/register`, data);
  }
  update(id: number, data: IHospital) {
  return this.http.put(`${this.apiURL}/${id}`, data);
}

  login(data: ILogin): Observable<any> {
    return this.http.post(`${this.apiURL}/login`, data);
  }
  // vaccine : 
 addVaccine(hospitalId: number, data: any): Observable<any> {
  return this.http.post(`${API_BASE_URL}/vaccine/add/${hospitalId}`, data);
}
getHospitalVaccines(hospitalId: number): Observable<any> {
  return this.http.get(`${API_BASE_URL}/vaccine/hospital/${hospitalId}`);
}
getAllVaccines(): Observable<any> {
  return this.http.get(`${API_BASE_URL}/vaccine/all`);
}

updateVaccine(id: number, data: any): Observable<any> {
  return this.http.put(
    `${API_BASE_URL}/vaccine/update/${id}`,
    data
  );
}

deleteVaccine(id: number): Observable<any> {
  return this.http.delete(
    `${API_BASE_URL}/vaccine/delete/${id}`,
    { responseType: 'text' as 'json' }
  );
}

//vaccine center search
  getHospitalsByCity(cityId: number) {
        return this.http.get(`${this.apiURL}/city/${cityId}`);
    }

    getCities() {
        return this.http.get(`${API_BASE_URL}/cities`);
    }
    getAllHospitals(){
       return this.http.get(`${this.apiURL}`);
}

//search vaccine by name
searchVaccine(name: string) {
  return this.http.get(`${API_BASE_URL}/vaccine/search/${name}`);
}
}
