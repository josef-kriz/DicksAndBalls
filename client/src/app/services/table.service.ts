import { inject, Injectable } from '@angular/core'
import { MainSocket } from '../sockets/main.socket'
import { BehaviorSubject, forkJoin, lastValueFrom, Observable } from 'rxjs'
import { JoinTableMessage, TableInfo, TableUpdateMessage } from '../models/message'
import { ChatService } from '../chat/chat.service'
import { Router } from '@angular/router'
import { tap } from 'rxjs/operators'
import { focusOnAlertInput } from '../util/helpers'
import { TranslateService } from '@ngx-translate/core'
import type { AddTableMessage } from '@shared/types/message'
import { AlertController, LoadingController, MenuController } from '@ionic/angular/standalone'

const DEFAULT_TABLE: TableInfo = {
  id: 'main',
  name: 'Main',
  playersCount: 0,
}

@Injectable({
  providedIn: 'root',
})
export class TableService {
  private alertController = inject(AlertController)
  private chatService = inject(ChatService)
  private loadingController = inject(LoadingController)
  private menuController = inject(MenuController)
  private router = inject(Router)
  private socket = inject(MainSocket)
  private translateService = inject(TranslateService)

  currentTable$ = new BehaviorSubject<TableInfo>(DEFAULT_TABLE)

  private reconnecting = false
  private tables: TableInfo[] = []

  constructor() {
    this.socket.on('disconnect', async () => {
      await this.showConnectionError()
    })

    this.socket.on('connect_error', async () => {
      await this.showConnectionError()
    })

    this.socket.on('connect', async () => {
      if (this.reconnecting) {
        await this.loadingController.dismiss()
        this.reconnecting = false
      }

      this.joinTable(this.currentTable$.getValue().id)
    })
  }

  getTables(): Observable<TableUpdateMessage> {
    return this.socket.fromEvent<TableUpdateMessage>('table_event').pipe(
      tap({
        next: message => this.tables = message.tables,
        error: () => this.showConnectionError()
      }),
    )
  }

  joinTable(tableId: string): void {
    const joinMessage: JoinTableMessage = {
      type: 'join_table',
      id: tableId,
    }
    this.socket.emit('player_event', joinMessage, (): void => {
      // the table doesn't exist
      this.router.navigate(['table', 'main']).then()
    })

    const table = this.tables.find(table => table.id === tableId)
    if (table) this.currentTable$.next(table)

    if (this.currentTable$.getValue().id !== tableId) this.chatService.changeContext()
  }

  async addTable(): Promise<void> {
    const tableName = await this.askForTableName()
    if (!tableName) {
      return
    }
    const message: AddTableMessage = {
      type: 'add_table',
      name: tableName,
    }

    this.socket.emit('table_event', message, async (error?: string, id?: string) => {
      if (error) {
        const translatedErrorMessage = await lastValueFrom(this.translateService.get(error))
        await this.showErrorAlert(translatedErrorMessage)
      } else if (id) {
        await this.router.navigate(['table', id])
        await this.menuController.close('main-menu')
        this.chatService.changeContext()
      }
    })
  }

  dispose(): void {
    this.socket.removeAllListeners('table_event')
  }

  private async askForTableName(): Promise<string | undefined> {
    const [header, message, placeholder, cancelText, createTableText] = await lastValueFrom(forkJoin([
      this.translateService.get('Main.table_name_header'),
      this.translateService.get('Main.table_name_message'),
      this.translateService.get('Main.table_name_placeholder'),
      this.translateService.get('cancel'),
      this.translateService.get('Main.table_name_submit'),
    ]))

    const alert = await this.alertController.create({
      header,
      message,
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder,
        },
      ],
      buttons: [
        {
          text: cancelText,
          role: 'cancel',
        },
        {
          text: createTableText,
          role: 'submit',
        }
      ]
    })

    await alert.present()

    focusOnAlertInput(alert)

    const dismiss = await alert.onWillDismiss()

    if (
      dismiss &&
      dismiss.role === 'submit' &&
      dismiss.data &&
      dismiss.data.values
    ) {
      return dismiss.data.values.name
    }
  }

  async showErrorAlert(message?: string): Promise<void> {
    const [header, defaultText, okText] = await lastValueFrom(forkJoin([
      this.translateService.get('error'),
      this.translateService.get('Main.table_name_error'),
      this.translateService.get('ok'),
    ]))

    if (!message) message = defaultText

    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: okText,
        },
      ]
    })

    await alert.present()
  }

  private async showConnectionError(): Promise<void> {
    this.reconnecting = true

    if (!(await this.loadingController.getTop())) {
      const messageText = await lastValueFrom(this.translateService.get('Main.connection_error'))
      const message = await this.loadingController.create({
        message: messageText,
      })
      await message.present()

      // abort presenting if message should have already been dismissed
      if (!this.reconnecting) await message.dismiss()
    }
  }
}
