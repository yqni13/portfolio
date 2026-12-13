import { CommonModule } from "@angular/common";
import { Component, computed, input } from "@angular/core";

@Component({
    selector: 'app-singlecolor-loader',
    template: `
    <div class="loader" [ngStyle]="sizeStyle()"></div>
    `,
    imports: [CommonModule],
    styleUrl: './single-color.loader.component.scss'
})
export class SingleColorLoaderComponent {

    readonly size = input('20px');

    readonly sizeStyle = computed<Record<string, string>>(() => this.computeSizeStyle());

    private computeSizeStyle(): Record<string, string> {
        return {'width': `${this.size()}`, 'height': `${this.size()}`};
    }
}