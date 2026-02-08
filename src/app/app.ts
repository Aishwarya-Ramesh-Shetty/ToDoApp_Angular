import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  task = ""

  taskList:any = []

  addTask(){
    if(this.task.trim() === '') return; // Check if the task is empty or only contains whitespace

    const taskList = {
      id:this.taskList.length + 1,
      title:this.task,
      completed:false
    }
    this.taskList.push(taskList)
    this.task = " " // Clear the input field after adding the task
  }

  todoToggle(taskL:any){
    taskL.completed = !taskL.completed
  }

  deleteTask(taskId:number){
    this.taskList = this.taskList.filter((item:any)=> item.id !== taskId)
  }
 
}
