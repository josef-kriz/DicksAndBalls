import { Component, OnInit, ViewChild } from '@angular/core'
import { ChatService, Message } from './chat.service'
import { TableService } from '../services/table.service'
import { SettingsService } from '../settings/settings.service'
import {
  IonButton,
  IonButtons, IonContent, IonFooter,
  IonHeader,
  IonIcon, IonInput,
  IonMenu,
  IonText,
  IonTitle,
  IonToolbar,
  MenuController
} from '@ionic/angular/standalone'
import { TranslatePipe } from '@ngx-translate/core'
import { LinkifyPipe } from '../util/linkify.pipe'
import { FormsModule } from '@angular/forms'
import { AsyncPipe, NgForOf, NgIf } from '@angular/common'

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
  imports: [
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    TranslatePipe,
    IonText,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonFooter,
    IonInput,
    LinkifyPipe,
    FormsModule,
    NgIf,
    AsyncPipe,
    NgForOf
  ]
})
export class ChatComponent implements OnInit {
  @ViewChild('chatContent') private readonly chatContent?: HTMLIonContentElement;
  messages: Message[] = []
  message = ''
  unread = 0

  currentTable$ = this.tableService.currentTable$

  constructor(
    private chatService: ChatService,
    private menuController: MenuController,
    private settingsService: SettingsService,
    private tableService: TableService,
  ) {
  }

  ngOnInit(): void {
    this.chatService.getMessages().subscribe(this.handleMessage)
    this.chatService.contextChanged$.subscribe(() => {
      this.messages = []
    })
  }

  openChat(): void {
    (document.querySelector('#chat-input > input') as HTMLInputElement)?.focus()
    this.unread = 0
    this.chatService.unread$.next(0)
    this.chatContent?.scrollToBottom(1000)
  }

  trackByMessageId(_: number, message: Message): string {
    return message.id
  }

  async closeChat(): Promise<void> {
    await this.menuController.close('chat')
  }

  async sendMessage(): Promise<void> {
    if (this.message) {
      await this.chatService.sendMessage(this.message)
      this.message = ''
    }
  }

  private handleMessage = async (message: Message) => {
    this.messages.push(message)
    this.chatContent?.scrollToBottom(500)
    if (!(await this.menuController.isOpen('chat'))) {
      if (await this.settingsService.getSounds()) {
        const audio = new Audio('assets/sounds/message.mp3')
        await audio.play()
      }
      this.unread++
      this.chatService.unread$.next(this.unread)
    }
  }
}
