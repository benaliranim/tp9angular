import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';
import { Auth } from './services/auth';
import { RechercheParMateriauComponent } from './recherche-par-materiau/recherche-par-matériau';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { UpdatemeubleComponent } from './update-meuble/update-meuble';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Mesmeubles');
  router: any;
  constructor (public authService: Auth) {}
  ngOnInit () {
    let isloggedin: string;
    let loggedUser:string;
    isloggedin = localStorage.getItem('isloggedIn') !;
    loggedUser = localStorage.getItem('loggedUser') !;
    if (isloggedin!="true" || !loggedUser)
    this.router.navigate(['/login']);
    else
    this.authService.setLoggedUserFromLocalStorage(loggedUser);
    }
    
  onLogout(){
    this.authService.logout();
  }
}
