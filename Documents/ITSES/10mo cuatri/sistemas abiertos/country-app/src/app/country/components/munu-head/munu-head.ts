import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-munu-head',
  imports: [],
  template: `<p>munu-head works!</p>`,
  styleUrl: './munu-head.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MunuHead { }
