import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(public http :HttpClient) { }
  geturl = 'http://localhost:3033/'


getFun(url:any){
  console.log(url,'getsample api')
  return this.http.get(this.geturl+url)
}

postFun(url:any,data:any){
  return this.http.post(this.geturl+url,data)
}




}
