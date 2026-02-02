import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UserCard } from './user-card/user-card';
import { mockData,User } from './dataModel/user-model';
FormsModule;
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, UserCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal<string>('Users');
  protected readonly usernameQuery = signal<string>('');
  protected readonly selectedUser = signal<string>('');
  protected readonly filteredData = signal(mockData);
  filterUser(userEmail:string): void {
    this.filteredData.set(mockData.filter((user)=>user.email == userEmail))
  }
  resetData():void{
      this.filteredData.set(mockData)
  }
}
