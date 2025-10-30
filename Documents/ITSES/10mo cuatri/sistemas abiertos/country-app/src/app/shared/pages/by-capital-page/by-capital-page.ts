import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-by-capital-page',
  imports: [],
  template: `<p>by-capital-page works!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByCapitalPage { }
