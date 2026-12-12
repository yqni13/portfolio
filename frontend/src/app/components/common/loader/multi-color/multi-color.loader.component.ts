import { Component } from "@angular/core";

@Component({
    selector: 'app-multicolor-loader',
    template: `
    <div class="loader-wrapper">
        <div class="loader">
            <span>Loading...</span>
        </div>
    </div>
    `,
    styleUrl: './multi-color.loader.component.scss',
})
export class MultiColorLoaderComponent {}