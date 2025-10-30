import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-country',
  imports: [],
  template: `<p>country works!</p>`,
  styleUrl: './country.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Country { }
