import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-todo',
  imports: [FormsModule,NgFor,RouterLink,RouterOutlet],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  constructor(private authService:AuthService){};
  editingIndex:number | null = null;
  editingTask:string = '';
newTask = '';
tasks:string [] = [];
addTask(){
  if(this.newTask.trim()){
    this.tasks.push(this.newTask);
    this.newTask = '';
  }
}
deleteTask(index:number){
this.tasks.splice(index, 1);
}
 userlist:any;
ngOninit(){
  this.authService.getuserList().subscribe((data:any)=>{
    console.log(data);
    this.userlist = data.userlist
  })
}

// updateTask(index:number){
//   this.newTask
// }
}
