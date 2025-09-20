import { Alert } from './../../../angular/session2Angular/src/app/components/alert/alert';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./shared/components/footer/footer.component";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('E-commerce');
  private readonly id = inject(PLATFORM_ID)

  //Dom, Bom, Window ,document ,localstorage ----------rdont run on server  only on borswer

  ngOnInit(): void {
    // if(typeof localStorage != 'undefined'){
    //   localStorage.setItem('name','name')
    // }

    // if (isPlatformBrowser(this.id)) {
    //   window.alert('hello')
    // }
  }
}
