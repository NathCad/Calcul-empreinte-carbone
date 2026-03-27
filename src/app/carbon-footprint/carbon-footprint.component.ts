import { Component, Input,inject   } from '@angular/core';
import { CarbonFootprintComputeService } from '../carbon-footprint-compute.service';



@Component({
    selector: 'app-carbon-footprint',
    templateUrl: './carbon-footprint.component.html',
    styleUrls: ['./carbon-footprint.component.css'],
    standalone: false
})
export class CarbonFootprintComponent {
  private carbonFootprintComputeService = inject(CarbonFootprintComputeService);
  @Input() consommationParLitrePour100Km: number = 100;
  @Input() nombreDeKm!: number;
  quantiteCO2Totale: number = 0;

  
  voyages = this.carbonFootprintComputeService.getVoyages();
  

//Vérifie si la consommation est élevée
getNiveauDeConsommation(): boolean{
  return(this.consommationParLitrePour100Km > 7);
}

get consommationTotale(): number {
  // On peut calculer soit comme somme de chaque voyage, soit approximation
  return this.voyages.reduce((total, voyage) => total + (voyage.nombreDeKm * voyage.consommationParLitrePour100Km) / 100, 0);
}

// Calcul de la consommation moyenne pour 100 km
get consommationMoyenne(): number {
  if (this.voyages.length === 0) return 0;
  const sommeConso = this.voyages.reduce((total, voyage) => total + voyage.consommationParLitrePour100Km, 0);
  return sommeConso / this.voyages.length;
}


//Ajout bouton +100km
ajouterBouton(){
  this.nombreDeKm += 100
}


      genererVoyage() {
         const distance = Math.floor(Math.random() * 1000) + 1;
         const consommation = Math.floor(Math.random() * 10) + 1;
         this.carbonFootprintComputeService.addVoyage({ distanceKm: distance, consommationPour100Km: consommation });
         this.voyages = this.carbonFootprintComputeService.getVoyages();
         this.calculerTotalEtMoyenne();
      }

      calculerTotalEtMoyenne() {
        let resume = this.carbonFootprintComputeService.getResumeVoyages();
        this.nombreDeKm = resume.distanceKm;
        this.consommationParLitrePour100Km = resume.consommationParLitrePour100Km;
        this.quantiteCO2Totale = resume.quantiteCO2Totale;
      }
   }