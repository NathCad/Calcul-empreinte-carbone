import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CarbonFootprintComputeService {
  private voyages = [
    { nombreDeKm: 100, consommationParLitrePour100Km: 5.5, quantiteCO2: 0 },
    { nombreDeKm: 200, consommationParLitrePour100Km: 6.5, quantiteCO2: 0 },
    { nombreDeKm: 300, consommationParLitrePour100Km: 7.5, quantiteCO2: 0 },
    { nombreDeKm: 400, consommationParLitrePour100Km: 8.5, quantiteCO2: 0 },
    { nombreDeKm: 500, consommationParLitrePour100Km: 9.5, quantiteCO2: 0 },
  ];

  getVoyages() {
    return this.voyages;
  };

  getResumeVoyages() {
    let distanceKm = 0;
    let consommationParLitrePour100Km = 0;
    let quantiteCO2Totale = 0;
   this.voyages.forEach(voyage => {
    distanceKm += voyage.nombreDeKm;
    consommationParLitrePour100Km += voyage.consommationParLitrePour100Km;
    quantiteCO2Totale += voyage.quantiteCO2;
  });
  return { distanceKm, consommationParLitrePour100Km, quantiteCO2Totale };
}

  addVoyage(voyage: any) {
    voyage.quantiteCO2 = (voyage.distanceKm * voyage.consommationPour100Km) / 100 * 2.3;
    this.voyages.push(voyage);
  }

  
}
