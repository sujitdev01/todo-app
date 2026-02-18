import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) {}
  getuserList(){
    const url = 'https://dummyjson.com/products';
    return this.http.get(url);
  }
  

}
