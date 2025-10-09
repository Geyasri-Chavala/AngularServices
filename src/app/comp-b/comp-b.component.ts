import { Component } from '@angular/core';
import { SalonService } from '../salon.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {
  constructor(public salonService : SalonService) {

    this.salonService.paymentMessanger.subscribe((result:string) => {
      console.log(result);
    })

   }
   Salonproducts:string[]=[];
    getSalonService() {
      this.Salonproducts = this.salonService.getSalonService();
      console.log(this.Salonproducts);
    } 

    SalonLocations:string[]=[];
    getSalonLocations() {
      this.SalonLocations = this.salonService.getSalonLocationsList();
      console.log(this.SalonLocations);
    }


    





















}
