import { computed, inject, Injectable, signal } from "@angular/core";
import { DeviceService } from "./device.service";
import { SmoothScrollService } from "./smoothscroll.service";
import { PreloadService } from "./preload.service";
import { PreloadData } from "../utils/interfaces/preload.interface";

@Injectable({
    providedIn: 'root'
})
export class NavigationService {

    private readonly device = inject(DeviceService);
    private readonly preload = inject(PreloadService);
    private readonly smoothScroll = inject(SmoothScrollService);

    private observer!: IntersectionObserver;
    private readonly section = signal<string>('head-home');
    readonly activeSection = computed(() => this.section());

    navigateToTop(document: Document) {
        if(document.scrollingElement !== null) {
            this.smoothScroll.navigateGlobal(0);
        }
    }

    navigateToHeader(id: string) {
        this.smoothScroll.navigateGlobal(id);
    }

    observe(ids: string[]) {
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        this.section.set(entry.target.id);
                    }
                });
            },
            {
                // Define how much of section must be visible to trigger (0.4 => 40%).
                threshold: this.device.isMobile() ? 0.1 : 0.4,
                rootMargin: '0px'
            }
        );
        ids.forEach(id => {
            const element = document.getElementById(id);
            if(element) {
                this.observer.observe(element);
            }
        });
    }

    getScrollMaxHeight(): number {
        const documentHeight = Math.max(
            document.body.scrollHeight,
			document.body.offsetHeight,
            document.body.clientHeight,
            document.documentElement.scrollHeight,
			document.documentElement.offsetHeight,
            document.documentElement.clientHeight,
        );
        const windowHeight = window.innerHeight;

        return documentHeight - windowHeight;
    }

    async preloadOnScroll(data: PreloadData[]) {
        await this.preload.preloadMultiple(data);
    }

    disconnect() {
        this.observer?.disconnect();
    }
}