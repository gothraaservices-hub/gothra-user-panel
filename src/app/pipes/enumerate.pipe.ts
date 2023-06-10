import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'enumerate'
})
export class EnumeratePipe implements PipeTransform {

  // create an array based on a number
  transform(n: number): number[] {
    return [...Array(n)].map((_, i) => i);
  }
}