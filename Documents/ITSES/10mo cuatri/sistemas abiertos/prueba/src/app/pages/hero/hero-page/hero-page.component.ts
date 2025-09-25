import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  templateUrl: './hero-page.component.html',
  styleUrls: ['./hero-page.component.scss']
})
export class HeroPageComponent {

  name: string = 'Ironman';

  age: number = 45;

  getHeroDescription() {
    return `${ this.name } - ${ this.age }`;
  }

  changeHero() {
    this.name = 'Spiderman';
    this.age = 22;
  }

  resetForm() {
    this.name = 'Ironman';
    this.age = 45;
  }

  changeAge() {
    this.age = 60;
  }
  
}
