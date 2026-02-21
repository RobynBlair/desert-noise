import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MenuMain } from '../menu-main/menu-main';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
  imports: [MenuMain],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'app-header'
  }
})
export class Header {

}