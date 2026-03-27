import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: false
})
export class HeaderComponent {
 titre: string = 'Mon empreinte carbone';
 nomUtilisateur: string = 'Nathalie';
 voitureImg: string =  'assets/images/car.png';
}
