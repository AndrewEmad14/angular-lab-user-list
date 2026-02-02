import { Component,input } from '@angular/core';
import {User} from "../dataModel/user-model"

@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
    userList = input<User[]>([]) ;
  titleColors: Map<string, string> = new Map([
    ['Admin', 'blue'],
    ['Client', 'green'],
    ['Moderator', 'orange'],
  ]);
}
