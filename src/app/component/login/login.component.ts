import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
userName = '';
password = '';
constructor(private router:Router){}
login(){
  if(this.userName === 'admin' && this.password === '123'){
    this.router.navigate(['/todo']);
  }else{
    alert('invalid username and password');
  }
}
}
