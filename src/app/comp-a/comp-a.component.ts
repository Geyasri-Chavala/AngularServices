import { Component } from '@angular/core';
import { SalonService } from '../salon.service';

// created the service in app.module.ts 
// registered the service 
// injected the service in the constructor of this component


@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {

SalonService:string[] = [];  // to hold the array of salon service
  constructor(public salonService: SalonService) {
}

getSalonService() {
  this.SalonService=this.salonService.getSalonService(); // "SalonC" "SalonG" "SalonS"
  console.log(this.SalonService);
}


// want to send athis data to comp-a to comp-b using service 

paymentTransaction() {
  let amount = 5000;
  this.salonService.paymentDetails(amount.toString());


}


}