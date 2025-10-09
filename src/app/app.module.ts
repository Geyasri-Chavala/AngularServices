import { NgModule } from '@angular/core';
import { CompAComponent } from './comp-a/comp-a.component';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { SalonService } from './salon.service';
import { CompBComponent } from './comp-b/comp-b.component';
import { LocationService } from './location.service'; 

@NgModule({
  declarations: [
    AppComponent,
    CompAComponent,
    CompBComponent
  
  ],
  imports: [
    BrowserModule
  ],
 providers: [SalonService, LocationService],
  bootstrap: [AppComponent]
})
export class AppModule {
   constructor(private salonService: SalonService) {}

  getSalonService() {
    const services = this.salonService.getSalonService();
    console.log('Salon Services:', services);
  }
}
 
