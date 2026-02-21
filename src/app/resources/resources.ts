import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RESOURCES } from './resources.data';

@Component({
  selector: 'app-resources',
  templateUrl: './resources.html',
  styleUrl: './resources.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'app-resources' },
})
export class Resources {
  protected readonly resources = RESOURCES;
}