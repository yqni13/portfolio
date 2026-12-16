import { computed, inject, Injectable, signal } from "@angular/core";
import { NotifyModalMessage } from "../utils/interfaces/notify-modal.interface";
import { SmoothScrollService } from "./smoothscroll.service";

@Injectable({
    providedIn: 'root'
})
export class NotifyModalService {

    private readonly smoothScrolling = inject(SmoothScrollService);

    private readonly notifications = signal<NotifyModalMessage[]>([]);
    private readonly hasMockNotification = signal(false);
    readonly activeNotifications = computed(() => this.notifications());
    readonly isActive = computed(() => this.notifications().length > 0 || this.hasMockNotification());

    notify(notification: NotifyModalMessage) {
        if(notification.autoClose && !notification.displayTimeInMilliseconds) {
            notification.displayTimeInMilliseconds = 3000;
        }

        const notificationExists = this.notifications().find((entry) => 
            entry.title === notification.title && entry?.text === notification?.text);

        // Add only notifications that doesn't actively exist.
        if(!notificationExists) {
            if(notification.autoClose) {
                notification.displayHandler = setTimeout(() => {
                    this.close(notification);
                    this.smoothScrolling.unlockGlobal();
                }, notification.displayTimeInMilliseconds ?? 3000);
            }
            // Stop background scrolling by locking global scroll instance.
            this.smoothScrolling.lockGlobal();

            this.notifications.update(current => [...current, notification]);
        }
    }

    close(notification: NotifyModalMessage) {
        this.notifications.update(current => current.filter(entry => entry !== notification));
    }
}