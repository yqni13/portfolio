import { afterNextRender, Component, computed, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/common/navbar/navbar.component';
import { Footer } from './components/common/footer/footer.component';
import { HeroComponent } from './components/pages/hero/hero.component';
import { WorkComponent } from './components/pages/work/work.component';
import { SkillsComponent } from './components/pages/skills/skills.component';
import { AboutComponent } from './components/pages/about/about.component';
import { ExperienceComponent } from './components/pages/experience/experience.component';
import { ContactComponent } from './components/pages/contact/contact.component';
import { NotifyModalComponent } from './components/common/modal/notify-modal/notify-modal.component';
import { NotifyModalService } from './services/notify-modal.service';
import { CommonModule } from '@angular/common';
import { BackgroundComponent } from './components/common/background/background.component';
import { ScrollDownIndicatorComponent } from './components/common/indicator/scroll-down/scroll-down.indicator.component';
import { NavigationService } from './services/navigation.service';
import { IndicatorOption } from './utils/enums/indicator-option.enum';
import { PreloadService } from './services/preload.service';
import { ResourceOption } from './utils/enums/resource-option.enum';
import { PreloadData } from './utils/interfaces/preload.interface';
import { environment } from '../environments/environment';
import { InitComponent } from './components/common/init/init.component';
import { DeviceService } from './services/device.service';
import { ScrollIndicatorService } from './services/scroll-indicator.service';
import { InitService } from './services/init.service';
import { SmoothScrollParams } from './utils/interfaces/smoothscroll.interface';
import { SmoothScrollService } from './services/smoothscroll.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.html',
	styleUrl: './app.scss',
	imports: [
		InitComponent,
		BackgroundComponent,
		CommonModule,
		Navbar,
		HeroComponent,
		WorkComponent,
		SkillsComponent,
		AboutComponent,
		ExperienceComponent,
		ContactComponent,
		Footer,
		RouterOutlet,
		NotifyModalComponent,
		ScrollDownIndicatorComponent
	],
	host: {
        '(document:keydown.escape)': 'this.modal.closeTopNotificationOnEscape()'
    }
})
export class App implements OnInit, OnDestroy {

	private readonly init = inject(InitService);
	private readonly device = inject(DeviceService);
	private readonly preload = inject(PreloadService);
	private readonly navigation = inject(NavigationService);
	private readonly smoothScroll = inject(SmoothScrollService);
	protected readonly modal = inject(NotifyModalService);
	protected readonly scrollIndicator = inject(ScrollIndicatorService);

	protected readonly title = signal('portfolio');
	protected readonly scrolledToBottom = signal(false);
	protected readonly isInitialized = signal(false);
	protected readonly isDevEnv = computed(() => environment.ENV_MODE === 'development');

	protected readonly IndicatorOptionEnum = IndicatorOption;

	private delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
	private readonly smoothScrollParams: SmoothScrollParams = { autoRaf: true, lerp: 0.1 };

	constructor() {
		afterNextRender(() => { this.handleScrollDownIndicator(); });
	}

	async ngOnInit() {
		this.device.setDeviceInfo();

		const images: PreloadData[] = this.mapImagesToPreload();
		await this.preload.preloadMultiple(images);

		this.smoothScroll.initGlobalInstance(this.smoothScrollParams);

		if (!this.isDevEnv()) {
			this.smoothScroll.lockGlobal(); // Block scrolling until init animation ends.
			await this.delay(this.init.delays.total);
			this.closeInitAnimation();
			this.smoothScroll.unlockGlobal();
		}
	}

	private handleScrollDownIndicator() {
		const scrollHandler = () => {
			const max = this.navigation.getScrollMaxHeight();
			const scrolled = Math.max(document.documentElement.scrollTop, document.body.scrollTop);
			this.scrolledToBottom.set(Math.ceil(scrolled) >= max);
		};

		window.addEventListener('scroll', scrollHandler, { passive: true });
		// No cleanup/destroyref necessary as root component does not get destroyed.
	}

	private mapImagesToPreload(): PreloadData[] {
		const preloadData: PreloadData[] = [];
		preloadData.push({
			option: ResourceOption.IMG, url: 'yqni13_logo.webp'
		});

		return preloadData;
	}

	private closeInitAnimation() {
		this.isInitialized.set(true);
	}

	ngOnDestroy() {
		this.smoothScroll.destroyGlobal();
	}
}
