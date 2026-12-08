import type {Player} from './types';
export const COURT_WIDTH_CM = 1500;
export const HALF_COURT_HEIGHT_CM = 1400;
export const HOOP_DISTANCE_CM = 157.5;
export const PAINT_WIDTH_CM = 490;
export const PAINT_HEIGHT_CM = 580;
export const FREE_THROW_RADIUS_CM = 180;
export const THREE_PT_RADIUS_CM = 675
export const HOOP_RADIUS_CM = 22.5;
export const PLAYER_RADIUS_CM = 45;
export interface VisualStyle{
    fill: string;
    stroke: string;
    number: string;
}
export const TEAM_STYLES: Record<Player['team'], VisualStyle> ={
    offense: {
        fill:'#1d4ed8',
        stroke:'#FFFFFF',
        number:'#FFFFFF',
    },
    defense:{
        fill:'#FFFFFF',
        stroke:'#1C1C1C',
        number:'#1C1C1C',
    },
};
