// service means it is a simple class 

import {  EventEmitter, Injectable } from "@angular/core";
import { LocationService } from "./location.service";

// by using@Injectable angular identifies SalonService as a service
// and it can be injected as a dependency in other components or services

@Injectable()
export class SalonService {

    constructor(public LocationService:LocationService) {

    }  

    getSalonService() {
       return ['Haircut', 'Facial', 'Spa', 'Manicure'];
  
    }       

    getSalonProducts() {
        let Shampoo = 'L\'Oreal';
        let Conditioner = 'Pantene';
        let HairGel = 'Gatsby';
        let HairSpray = 'TRESemme'; 

         return ['Shampoo', 'Conditioner', 'Hair Gel', 'Hair Spray'];


    }

paymentMessanger = new EventEmitter<string>();

paymentDetails(amount:string){
    this.paymentMessanger.emit(amount);
}
getSalonLocationsList(){
        return    this.LocationService.getLocationsList();

}

}