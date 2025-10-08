import { Component } from '@angular/core';
import { SalonService } from './salon.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private salonService: SalonService) {}

  getSalonService() {
    const services = this.salonService.getSalonService();
    console.log('Salon Services:', services);
  }
}

