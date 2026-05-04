import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IFeedback{
  name:string;
  hospitalName:string;
  email:string;
  mobile:number;
  doctorKnowledge:number;
  nurseKnowledge:number;
  waitingTime:number
  hygiene:number;
  message:String;
}


@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private apiUrl=`${API_BASE_URL}/feedback`;

  constructor(private http: HttpClient) { }

  submit(feedback: IFeedback):Observable<IFeedback> {
    return this.http.post<IFeedback>(this.apiUrl, feedback);
  }

  getAll():Observable<IFeedback[]> {
    return this.http.get<IFeedback[]>(this.apiUrl);
  }
}
