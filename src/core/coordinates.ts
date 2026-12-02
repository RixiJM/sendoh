import { COURT_WIDTH_CM, HALF_COURT_HEIGHT_CM } from './courtConstants';
import type { Point, ViewportTransform } from './types';

export function calculateCourtTransform(
    containerWidth: number,
    containerHeight: number,
    padding: number = 20
): ViewportTransform{
    const availableWidth = containerWidth - padding * 2;
    const availableHeight = containerHeight - padding * 2;

    const scaleX = availableWidth / COURT_WIDTH_CM
    const scaleY = availableHeight / HALF_COURT_HEIGHT_CM
    const scale = Math.max(0, Math.min(scaleX, scaleY));

    const offsetX = (containerWidth - COURT_WIDTH_CM * scale) / 2;
    const offsetY = (containerHeight - HALF_COURT_HEIGHT_CM * scale) / 2;

    return {scale, offsetX, offsetY};
}

export function courtToScreen(pointCm: Point, transform: ViewportTransform): Point{
    return {
        x: pointCm.x *transform.scale + transform.offsetX,
        y: pointCm.y *transform.scale + transform.offsetY,
    };
}

export function screenToCourt(pointPx: Point, transform: ViewportTransform): Point{
    return {
        x: (pointPx.x - transform.offsetX) / transform.scale,
        y: (pointPx.y - transform.offsetY) / transform.scale,
    };
}

