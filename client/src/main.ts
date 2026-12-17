import { enableProdMode, importProvidersFrom, isDevMode, provideZoneChangeDetection } from '@angular/core'
import { environment } from './environments/environment'
import { AppComponent } from './app/app.component'
import { bootstrapApplication } from '@angular/platform-browser'
import { PreloadAllModules, provideRouter, RouteReuseStrategy, withPreloading } from '@angular/router'
import { IonicRouteStrategy } from '@ionic/angular'
import { provideIonicAngular } from '@ionic/angular/standalone'
import { provideServiceWorker } from '@angular/service-worker'
import { routes } from './app/app.routes'
import { IonicStorageModule } from '@ionic/storage-angular'
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader'
import { provideTranslateService } from '@ngx-translate/core'
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { addIcons } from 'ionicons'
import {
  addOutline,
  addSharp,
  alertCircleOutline,
  alertCircleSharp,
  arrowRedoSharp,
  chatbubblesSharp,
  chevronBackOutline,
  chevronBackSharp,
  close,
  helpCircleOutline,
  helpCircleSharp,
  informationCircleOutline,
  informationCircleSharp,
  menu,
  person,
  personAdd,
  send,
  settingsSharp,
  shuffle
} from 'ionicons/icons'

if (environment.production) {
  enableProdMode()
}

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(), { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWithDelay:5000'
    }),
    importProvidersFrom(IonicStorageModule.forRoot()),
    provideHttpClient(withInterceptorsFromDi()),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json',
      }),
    }),
    provideAnimationsAsync(),
  ],
})
  .catch(err => console.log(err))

addIcons({
  'close': close,
  'settings-sharp': settingsSharp,
  'send': send,
  'add-outline': addOutline,
  'add-sharp': addSharp,
  'alert-circle-outline': alertCircleOutline,
  'alert-circle-sharp': alertCircleSharp,
  'help-circle-outline': helpCircleOutline,
  'help-circle-sharp': helpCircleSharp,
  'information-circle-outline': informationCircleOutline,
  'information-circle-sharp': informationCircleSharp,
  'chevron-back-outline': chevronBackOutline,
  'chevron-back-sharp': chevronBackSharp,
  'person': person,
  'person-add': personAdd,
  'arrow-redo-sharp': arrowRedoSharp,
  'shuffle': shuffle,
  'menu': menu,
  'chatbubbles-sharp': chatbubblesSharp,
})
