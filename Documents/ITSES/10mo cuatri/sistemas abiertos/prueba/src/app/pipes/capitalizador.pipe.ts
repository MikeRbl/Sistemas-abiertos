import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalizador'
})
export class CapitalizadorPipe implements PipeTransform {  

  transform(value: unknown, ...args: unknown[]): unknown {
      //un pipe para hacer todo mayusculas
      if (typeof value === 'string') {
        return value.toUpperCase();
      }
    return null;
  }

}
