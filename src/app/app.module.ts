import { NgModule } from '@angular/core';
import { CompAComponent } from './comp-a/comp-a.component';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { CompBComponent } from './comp-b/comp-b.component';
import { SwiggyFoodServices } from './swiggyfood.services';
 

@NgModule({
  declarations: [
    AppComponent,
    CompAComponent,
    CompBComponent
  
  ],
  imports: [
    BrowserModule
  ],
 providers: [SwiggyFoodServices],
  bootstrap: [AppComponent]
})
export class AppModule {
   constructor() {}

  
}
 
