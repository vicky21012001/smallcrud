import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.css'
})
export class CrudComponent {
NAME:any
ADDRESS:any
AGE:any
detail:any

constructor(private apiService:ApiService){

}
ngOnInit(){
  this.get()
}


fun(){
const obj ={
  name:this.NAME,
  address:this.ADDRESS,
  age:this.AGE
}
console.log(obj,'obj')

this.apiService.postFun('createcrud',obj).subscribe((data:any)=>{
  console.log(data,'data')
  if(data.status){
    alert('create success')
    this.get()
    this.clear()
  }else{
    alert('create failed')
  }
})
}





get(){
  this.apiService.getFun('getcrud').subscribe((data:any)=>{
    console.log(data,'get data')
    this.detail = data.data
  })
}

updateFunction(taskId:string){
  const obj ={
    _id : taskId,
    name:this.NAME,
    age:this.AGE,
    address:this.ADDRESS
  }

  this.apiService.postFun('updatecrud',obj).subscribe((data:any)=>{
    console.log(data,'update')
    if(data.status){
      alert(data.message)
      this.get()
      this.clear()
    }else{
      alert(data.message)
    }
  })
}

deleteFunction(taskId:string){
  const obj ={
    _id : taskId
  }

  this.apiService.postFun('deletecrud',obj).subscribe((data:any)=>{
    console.log(data,'delete')
    if(data.status){
      alert(data.message)
      this.get()
      this.clear()
    }else{
      alert(data.message)
    }
  })
}

clear(){
  this.ADDRESS=''
  this.NAME=''
  this.AGE=''
}

}
