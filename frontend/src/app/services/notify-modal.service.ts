import { computed, inject, Injectable, signal } from "@angular/core";
import { NotifyModalMessage } from "../utils/interfaces/notify-modal.interface";
import { SmoothScrollService } from "./smoothscroll.service";

@Injectable({
    providedIn: 'root'
})
export class NotifyModalService {

    private readonly smoothScroll = inject(SmoothScrollService);

    private readonly notifications = signal<NotifyModalMessage[]>([]);
    readonly activeNotifications = computed(() => this.notifications());
    readonly isActive = computed(() => this.notifications().length > 0);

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
                }, notification.displayTimeInMilliseconds ?? 3000);
            }

            // Stop background scrolling by locking global scroll instance.
            this.smoothScroll.lockGlobal();
            this.notifications.update(current => [...current, notification]);
        }
    }

    close(notification: NotifyModalMessage) {
        if (!this.notifications().includes(notification)) {
            return;
        }

        if (notification.displayHandler) {
            clearTimeout(Number(notification.displayHandler));
            notification.displayHandler = undefined;
        }

        this.notifications.update(current => current.filter(entry => entry !== notification));
        this.smoothScroll.unlockGlobal();
    }

    closeTopNotificationOnEscape() {
        const currNotification = this.notifications().at(-1);
        if (currNotification && !currNotification.autoClose) {
            this.close(currNotification);
        }
    }
}