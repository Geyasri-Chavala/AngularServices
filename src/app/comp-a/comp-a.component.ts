import { Component } from '@angular/core';
import { SwiggyFoodServices } from '../swiggyfood.services';



@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css'],
  // providers: [SwiggyFoodServices]
})
export class CompAComponent {
foodItems: string[] = [];

  constructor(public swiggy: SwiggyFoodServices) {}

    ngOnInit(): void {
    this.foodItems = this.swiggy.getFoodItems();


    }
  }