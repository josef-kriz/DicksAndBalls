import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular'
import { Subject } from 'rxjs'
import { Language } from '../models/language'

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private cardBackSubject = new Subject<string>()
  private cardTypeSubject = new Subject<string>()

  constructor(private storage: Storage) { }

  async setPlayerName(name: string): Promise<void> {
    await this.storage.create()
    await this.storage.set('playerName', name)
  }

  async getPlayerName(): Promise<string | null> {
    await this.storage.create()
    return this.storage.get('playerName')
  }

  getAvailableLanguages(): Language[] {
    return [{
      id: 'en',
      displayText: 'English',
    }, {
      id: 'cs',
      displayText: 'Česky',
    }]
  }

  async setLanguage(language: string): Promise<void> {
    await this.storage.create()
    await this.storage.set('language', language)
  }

  async getLanguage(): Promise<string> {
    await this.storage.create()
    const language = await this.storage.get('language')
    return language === null ? 'default' : language
  }

  async setSounds(sounds: boolean): Promise<void> {
    await this.storage.create()
    await this.storage.set('sounds', sounds)
  }

  async getSounds(): Promise<boolean> {
    await this.storage.create()
    const sounds = await this.storage.get('sounds')
    return sounds === null ? true : sounds
  }

  async setPopUps(popUps: boolean): Promise<void> {
    await this.storage.create()
    await this.storage.set('popUps', popUps)
  }

  async getPopUps(): Promise<boolean> {
    await this.storage.create()
    const sounds = await this.storage.get('popUps')
    return sounds === null ? true : sounds
  }

  async setSystemTheme(systemTheme: boolean): Promise<void> {
    await this.storage.create()
    await this.storage.set('systemTheme', systemTheme)
    // if true, apply system's defaults. Else toggle depending on darkTheme variable
    if (systemTheme) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
      document.body.classList.toggle('dark', prefersDark.matches)
    } else {
      document.body.classList.toggle('dark', await this.getDarkTheme())
    }
  }

  async getSystemTheme(): Promise<boolean> {
    await this.storage.create()
    const systemTheme = await this.storage.get('systemTheme')
    return systemTheme === null ? true : systemTheme
  }

  async setDarkTheme(darkTheme: boolean): Promise<void> {
    await this.storage.create()
    await this.storage.set('darkTheme', darkTheme)
    document.body.classList.toggle('dark', darkTheme)
  }

  async getDarkTheme(): Promise<boolean> {
    await this.storage.create()
    const darkTheme = await this.storage.get('darkTheme')
    return darkTheme === null ? false : darkTheme
  }

  async setCardBack(cardBack: string): Promise<void> {
    await this.storage.create()
    await this.storage.set('cardBack', cardBack)
    this.cardBackSubject.next(cardBack)
  }

  getCardBack(): Subject<string> {
    this.storage.create().then(() => {
      this.storage.get('cardBack').then((cardBack => {
        this.cardBackSubject.next(cardBack === null ? '1' : cardBack)
      }))
    })
    return this.cardBackSubject
  }

  async setCardType(cardType: string): Promise<void> {
    await this.storage.create()
    await this.storage.set('cardType', cardType)
    this.cardTypeSubject.next(cardType)
  }

  getCardType(): Subject<string> {
    this.storage.create().then(() => {
      this.storage.get('cardType').then((cardType => {
        this.cardTypeSubject.next(cardType === null ? 'single-headed' : cardType)
      }))
    })
    return this.cardTypeSubject
  }
}
