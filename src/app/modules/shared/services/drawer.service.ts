import { Injectable } from '@angular/core';

import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';

@Injectable({
  providedIn: 'root'
})
export class DrawerService {

  constructor(
    private offcanvasService: NgbOffcanvas,
  ) { }

  public open(content: any): void {
    this.offcanvasService.open(content, { position: 'end' });
  }
}
