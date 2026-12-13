import { Component, effect, inject, OnInit, signal } from "@angular/core";
import { BaseComponent } from "../base.component";
import { CommonModule } from "@angular/common";
import { environment } from "../../../../environments/environment";
import { PreloadService } from "../../../services/preload.service";
import { ResourceOption } from "../../../utils/enums/resource-option.enum";
import { ThemeHandlerService } from "../../../services/theme.service";

@Component({
    selector: 'app-about',
    imports: [
        CommonModule
    ],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss',
})
export class AboutComponent extends BaseComponent implements OnInit {

    private readonly preload = inject(PreloadService);
    private readonly themeHandler = inject(ThemeHandlerService);

    private portraitPaths: Record<string, string> = {
        light: `${environment.API_STORAGE_URL}/container/portfolio/portrait/about_light.webp`,
        dark: `${environment.API_STORAGE_URL}/container/portfolio/portrait/about_dark.webp`
    };

    protected readonly imgByTheme = signal<Record<string, string>>({});
    protected readonly isPlaceholderActive = signal(true);

    protected myInfo: Record<string, string> = {
        alias: 'yqni13',
        intro: 'I\'m Lukas, from Austria. After a career in Transportation & Logistics in my late 20s, I discovered my passion for software development and its endless possibilities.',
        text: 'With a keen eye for details and a strong ambition for clean, maintainable code, it\'s my pleasure to immerse myself in the development process. Specializing in the PEAN stack (PostgreSQL, Express.js, Angular and Node.js), I\'m always driven to learn and improve.\n\nOutside of work, I enjoy reading Manga and technology books, cooking, hiking and solving Sudokus. I also make a habit of exploring and analysing websites - studying what makes interfaces intuitive, where small details create big impact, and what separates good from great UX.',
        hint1: 'Want to know what',
        hint2: 'stands for?\nInvite me to an interview to find out ;)'
    };

    constructor() {
        super();
        this.data = {
            title: 'About',
            subTitle: 'Who am I?'
        };
        effect(async () => await this.setImgByTheme());
    }

    ngOnInit() {
        this.preload.preloadMultiple([
            { option: ResourceOption.IMG, url: this.portraitPaths['light'] },
            { option: ResourceOption.IMG, url: this.portraitPaths['dark'] },
        ]);
    }

    private async setImgByTheme() {
        const path = this.themeHandler.isDarkMode()
            ? this.portraitPaths['dark']
            : this.portraitPaths['light'];

        await this.isPathValid(path)
            .then((isValid: boolean) => {
                this.isPlaceholderActive.set(!isValid);
            });

        if (!this.isPlaceholderActive()) {
            this.imgByTheme.set({ 'background-image': `url(${path})` });
        }
    }

    private async isPathValid(origPath: string): Promise<boolean> {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = origPath;
        });
    }
}