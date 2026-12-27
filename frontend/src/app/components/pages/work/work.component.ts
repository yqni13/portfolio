import { Component, effect, inject, OnInit, signal } from "@angular/core";
import { BaseComponent } from "../base.component";
import { default as projectData } from "../../../data/work.json";
import { Project } from "../../../utils/interfaces/work.interface";
import { CommonModule } from "@angular/common";
import { WorkCardComponent } from "../../common/modal/work-card/work-card.component";
import { ProjectMandate } from "../../../utils/enums/work.enum";
import { ResourceOption } from "../../../utils/enums/resource-option.enum";
import { environment } from "../../../../environments/environment";
import { PreloadService } from "../../../services/preload.service";
import { GitHubApiService } from "../../../api/services/github.api.service";
import { default as contributionDummyData } from "../../../data/contribution.json";
import { ExtendedContributionData } from "../../../api/interfaces/github.api.interface";
import { ContributionComponent } from "../../common/contribution/contribution.component";
import { NavigationService } from "../../../services/navigation.service";
import { DeviceService } from "../../../services/device.service";
import { PreloadData } from "../../../utils/interfaces/preload.interface";

@Component({
    selector: 'app-work',
    imports: [
        CommonModule,
        ContributionComponent,
        WorkCardComponent
    ],
    templateUrl: './work.component.html',
    styleUrl: './work.component.scss',
    host: {
        '(window:click)': 'preventOpenDetails($event)'
    }
})
export class WorkComponent extends BaseComponent implements OnInit {

    private readonly device = inject(DeviceService);
    private readonly preload = inject(PreloadService);
    private readonly github = inject(GitHubApiService);
    private readonly navigation = inject(NavigationService);

    protected readonly cardDetails = signal<Project | null>(null);
    protected readonly contributionData = signal<ExtendedContributionData | null>(null);
    protected readonly isContributionLoading = signal(true);

    protected readonly allRepoLink = 'https://github.com/yqni13?tab=repositories';
    protected readonly cdnUrlBase = environment.API_STORAGE_URL.trim();
    protected projects: Project[] = this.mapProjectData(projectData as unknown as Project[]);

    constructor() {
        super();
        this.data = {
            title: 'Selected Work',
            subTitle: 'High-impact applications built with precision and care.'
        }

        effect(async () => {
            // Preload alternative (on scroll) for mobile mode => on hover stays preference for desktop mode.
            const section = this.navigation.activeSection();
            if (this.device.isMobile() && section === 'head-work') {
                await this.handlePreloadByMobileScroll();
            }
        })
    }

    async ngOnInit() {
        let data: ExtendedContributionData | null;
        if (environment.ENV_MODE.trim() === 'development') {
            data = this.github.mapContributionData(contributionDummyData);
        } else {
            data = await this.github.getContributionData() ?? null;
        }
        this.contributionData.set(data);
        this.isContributionLoading.set(!data);
    }

    openDetails(data: Project) {
        this.cardDetails.set(data);
    }

    closeDetails(isClosing: boolean) {
        if(isClosing) {
            this.cardDetails.set(null);
        }
    }

    preventOpenDetails(event: MouseEvent) {
        const classname = (event.target as HTMLElement).className;
        if(classname === 'prevent-details' || classname.includes('prevent-details')) {
            this.closeDetails(true);
        }
    }

    private mapProjectData(data: Project[]): Project[] {
        return data.map(project => ({
            ...project,
            type: {
                stack: project.type.stack,
                mandate: project.type.mandate as ProjectMandate
            },
            links: {
                repo: project.links.repo,
                ...(project.links.demo && { demo: project.links.demo }),
                ...(project.links.live && { live: project.links.live })
            }
        }));
    }

    private async handlePreloadByMobileScroll() {
        const data: PreloadData[] = [];
        this.projects.forEach((entry: Project) => {
            data.push({ option: ResourceOption.IMG, url: this.cdnUrlBase + entry.detailImg })
        });
        await this.preload.preloadMultiple(data);
    }

    async preloadThumbnail(path: string) {
        await this.preload.preloadSingle({
            option: ResourceOption.IMG,
            url: `${environment.API_STORAGE_URL}${path}`
        });
    }
}