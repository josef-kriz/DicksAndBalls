import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  EmbeddedViewRef,
  EnvironmentInjector,
  Injectable,
  Type,
} from '@angular/core'

@Injectable({
  providedIn: 'root'
})
export class DomService {
  constructor(
    private appRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector,
  ) {
  }

  appendComponentToBody<T>(component: Type<T>, timeout = 5000): ComponentRef<T> {
    const componentRef = createComponent(component, {
      environmentInjector: this.environmentInjector,
    })

    this.appRef.attachView(componentRef.hostView)

    const domElem = (componentRef.hostView as EmbeddedViewRef<unknown>)
      .rootNodes[0] as HTMLElement

    document.body.appendChild(domElem)

    setTimeout(() => {
      this.appRef.detachView(componentRef.hostView)
      componentRef.destroy()
    }, timeout)

    return componentRef
  }
}