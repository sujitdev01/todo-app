import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
//   userlist:any;
// constructor(private authService:AuthService){}
// ngOninit(){
//   this.authService.getuserList().subscribe((data:any)=>{
//     this.userlist = data.userlist
//   })
// }
}
