import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CarbonFootprintComputeService } from './carbon-footprint-compute.service';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { CarbonFootprintComponent } from './carbon-footprint/carbon-footprint.component';
import { CarbonFootprintResultComponent } from './carbon-footprint-result/carbon-footprint-result.component';
import { CarbonFootprintFormComponent } from './carbon-footprint-form/carbon-footprint-form.component';
import { AppRoutingModule } from './app-routing.module';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    CarbonFootprintComponent,
    CarbonFootprintResultComponent,
    CarbonFootprintFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  
  providers: [CarbonFootprintComputeService],
  bootstrap: [AppComponent]
})
export class AppModule { }
