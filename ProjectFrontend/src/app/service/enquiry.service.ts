import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Enquiry{
  name:string;
  email:string;
  mobile:number;
  subject:string;
  message:string;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {

  private apiUrl=`${API_BASE_URL}/enquiry`
  constructor(private http:HttpClient){
  }

  submit(enquiry:Enquiry):Observable<Enquiry>{
    return this.http.post<Enquiry>(this.apiUrl,enquiry);
  }
}
