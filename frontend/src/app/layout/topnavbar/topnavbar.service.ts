import { Injectable } from '@angular/core';
import { NavLink } from './topnavbar.model';

@Injectable({
  providedIn: 'root'
})
export class TopnavbarService {

  constructor() { }

  getNavLinks(): NavLink[] {
    return []; // Return an empty array as links are removed
  }
}
