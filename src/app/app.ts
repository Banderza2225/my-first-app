import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ComponentA} from'./component-a/component-a';
import {ComponentB} from'./component-b/component-b';
@Component({
  // changed our selector
  selector: 'root-directive', 
  imports: [RouterOutlet,ComponentA,ComponentB],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name:string="Martin";//our string variable
  age :number= 22;//our integer variable
}
