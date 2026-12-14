import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { RouteReuseStrategy } from '@angular/router'

import { IonicModule, IonicRouteStrategy } from '@ionic/angular'
import { IonicStorageModule } from '@ionic/storage-angular'

import { AppComponent } from './app.component'
import { AppRoutingModule } from './app-routing.module'
import { AboutComponent } from './about/about.component'
import { RulesComponent } from './rules/rules.component'
import { SettingsComponent } from './settings/settings.component'
import { ServiceWorkerModule } from '@angular/service-worker'
import { environment } from '../environments/environment'
import { MainSocket } from './sockets/main.socket'
import { ChatComponent } from './chat/chat.component'
import { FormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core'
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader'
import { DomService } from './services/dom.service'
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LinkifyPipe } from './util/linkify.pipe'

@NgModule({ declarations: [
        AppComponent,
        SettingsComponent,
        AboutComponent,
        RulesComponent,
        ChatComponent,
        LinkifyPipe,
    ],
    bootstrap: [AppComponent], imports: [AppRoutingModule,
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        IonicModule.forRoot(),
        IonicStorageModule.forRoot(),
        ServiceWorkerModule.register('ngsw-worker.js', {
            enabled: environment.production,
            registrationStrategy: 'registerWithDelay:5000',
        }),
        TranslateModule.forRoot({
            fallbackLang: 'en',
            loader: provideTranslateHttpLoader({ prefix: "./assets/i18n/", suffix: ".json" }),
        })], providers: [
        DomService,
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        MainSocket,
        provideHttpClient(withInterceptorsFromDi()),
    ] })
export class AppModule {
}
