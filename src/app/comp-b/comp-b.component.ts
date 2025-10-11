import { Component } from '@angular/core';
import { SwiggyFoodServices } from '../swiggyfood.services';


@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css'],
  providers: [SwiggyFoodServices]
})
export class CompBComponent{
foodItems: string[] = [];

  constructor(public swiggy: SwiggyFoodServices) {
   
    this.foodItems = this.swiggy.getFoodItems();
  }
    
}





















