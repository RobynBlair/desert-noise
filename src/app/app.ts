import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { BeehiivSubscribe } from './beehiiv-subscribe/beehiiv-subscribe';
import { GoogleCalendar } from './google-calendar/google-calendar';
import { MyStuff } from './my-stuff/my-stuff';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <main class="content-wrap" role="main">
      <h3>Electronic Dance Music in the Desert Southwest. Live shows I don't want to miss. Follow for our Calendar.</h3>
      <app-beehiiv-subscribe></app-beehiiv-subscribe>
      <hr>
      <app-google-calendar></app-google-calendar>
      <p>My name is Robyn Blair.</p>
      <p>Yes, I'm a real person. Which is exactly what a robot would say.</p>
      <p>I am a software developer, photographer, and a bit of a nerd who is interested in astronomy, music, dancing, and a variety of other fun things.</p>
      <p>
        <img src="/images/og-desertnoise.png" loading="lazy" width="350" alt="Desert Noise electronic dance music event photo in Arizona and California">
        &nbsp;
        <img src="/images/beatbox.jpg" loading="lazy" width="350" alt="Desert Noise electronic dance music event photo in Arizona and California">
      </p>
      <p>I wanted to make a music calendar for Phoenix so I would stop forgetting everything.</p>
      <p>I'm not here to spam you...too much. Just with music events you don't want to miss.</p>
      <p>
            <img src="images/dreamstate_queen_mary.jpg" loading="lazy" width="350" alt="Desert Noise electronic dance music event photo in Arizona and California">
            &nbsp;
            <img src="images/dreamstate_five_strings.jpg" loading="lazy" width="350" alt="Desert Noise electronic dance music event photo in Arizona and California">                
      </p>

      <app-my-stuff></app-my-stuff>
    </main>

    <app-footer></app-footer>
  `,
  styleUrl: './app.css',
  imports: [Header, Footer, MyStuff, BeehiivSubscribe, GoogleCalendar],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
