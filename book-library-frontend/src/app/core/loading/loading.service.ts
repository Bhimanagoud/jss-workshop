import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LoadingService {
    private _loading = signal(false);
    private _requestCount = 0;

    readonly loading = this._loading.asReadonly();

    show() {
        this._requestCount++;
        this._loading.set(true);
    }

    hide() {
        this._requestCount--;
        if (this._requestCount <= 0) {
            this._requestCount = 0;
            this._loading.set(false);
        }
    }
}
