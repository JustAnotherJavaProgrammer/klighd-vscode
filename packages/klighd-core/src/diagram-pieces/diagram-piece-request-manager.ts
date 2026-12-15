/*
 * KIELER - Kiel Integrated Environment for Layout Eclipse RichClient
 *
 * http://rtsys.informatik.uni-kiel.de/kieler
 *
 * Copyright 2021-2023 by
 * + Kiel University
 *   + Department of Computer Science
 *     + Real-Time and Embedded Systems Group
 *
 * This code is provided under the terms of the Eclipse Public License 2.0 (EPL-2.0).
 */

import { Bounds, Viewport, Zoomable } from 'sprotty-protocol'

/**
 * A IDiagramPieceRequestGenerator manages the ordering of diagram piece
 * requests.
 */
export interface IDiagramPieceRequestManager {
    /**
     * Submit info about current viewport position to be used to tell the server which elements to generate.
     */
    setViewport(viewport: Viewport): void

    /**
     * Submit info about current viewport bounds to be used to tell the server which elements to generate.
     */
    setViewportBounds(bounds: Bounds): void

    /**
     * Get the calculated bounds of the diagram viewport
     */
    getDiagramViewport(): Bounds & Zoomable

    /**
     * Debounce an action.
     * If this method is called before the timeout has finished, the previous action is cancelled.
     * @param handler The handler to be called
     * @param timeout The time to wait, before executing the handler
     */
    debounce(handler: TimerHandler, timeout: number): void
}
export class DiagramPieceRequestManager implements IDiagramPieceRequestManager {
    bounds: Bounds
    viewport: Viewport

    constructor() {
        this.bounds = { x: 0, y: 0, width: 0, height: 0 }
        this.viewport = { scroll: { x: 0, y: 0 }, zoom: 1 }
    }

    setViewportBounds(bounds: Bounds): void {
        this.bounds = bounds
    }

    setViewport(viewport: Viewport): void {
        this.viewport = viewport
    }

    getDiagramViewport(): Bounds & Zoomable {
        return {
            x: this.viewport.scroll.x,
            y: this.viewport.scroll.y,
            width: this.bounds.width / this.viewport.zoom,
            height: this.bounds.height / this.viewport.zoom,
            zoom: this.viewport.zoom
        }
    }

    debounceTimer: number

    /**
     * Debounces a function
     * 
     * Quirk: On the first invokation, the timer is ignored and the function is run immediately.
     * This is to simplify immediately doing the initial publishViewport to start diagram generation.
     * @param handler The function to be run if no other functions have been debounced before the timer elapes
     * @param timer The time to wait before running the handler
     */
    debounce(handler: Function, timer: number) {
        // Special case for the first invokation
        // It's ugly, but it works
        if (this.debounceTimer === undefined) {
            this.debounceTimer = NaN
            handler();
        } else {
            clearTimeout(this.debounceTimer);
            this.debounceTimer = setTimeout(handler, timer);
        }
    }
}
