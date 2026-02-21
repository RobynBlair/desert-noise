import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Resources } from '../resources/resources';

@Component({
  selector: 'app-resources-page',
  template: `
    <app-header></app-header>
    <main class="content-wrap" role="main" aria-labelledby="resources-heading">
      <h1 id="resources-heading" class="visually-hidden">Resources</h1>
      <app-resources></app-resources>
    </main>

    <app-footer></app-footer>
  `,
  styleUrl: './resources-page.css',
  imports: [Header, Resources, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'resources-page' },
})
export class ResourcesPage {}
