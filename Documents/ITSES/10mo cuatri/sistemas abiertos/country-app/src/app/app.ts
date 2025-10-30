import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HomePageComponent } from "./shared/pages/home-page/home-page.component";
import { FooterCountryComponent } from "./country/components/footer-country/footer-country.component";

@Component({
  selector: 'app-root',
  imports: [RouterLink, HomePageComponent, FooterCountryComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('country-app');
}
