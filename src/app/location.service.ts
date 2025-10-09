import {  EventEmitter, Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class LocationService {
        constructor() {}

    getLocationsList() {
       return ['New York', 'Los Angeles', 'Chicago', 'Houston'];   
    }     

}    