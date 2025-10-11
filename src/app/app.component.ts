import { Component } from '@angular/core';
import { SwiggyFoodServices } from './swiggyfood.services';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [SwiggyFoodServices]
})
export class AppComponent {
  constructor() {}

  
  }


