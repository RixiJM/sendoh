export interface Point {
  x: number;
  y: number;
}

export type TeamSide = 'offense' | 'defense';

export interface ViewportTransform {
    scale: number;
    offsetX: number;
    offsetY: number;
}

export interface Player {
    id: string;
    number: string;
    team: TeamSide;
    position: Point;
}

export interface Play {
    id: string;
    title: string;
    players: Player[];
    ballCarrierId: string | null;
}