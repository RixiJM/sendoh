import { create } from 'zustand';
import type { Play, Point} from '../core/types';
import { COURT_WIDTH_CM, HALF_COURT_HEIGHT_CM } from '../core/courtConstants';

export const PLAYER_RADIUS_CM = 0

function clampToCourt(pos: {x: number, y: number}) {
    return {
        x: Math.max(PLAYER_RADIUS_CM, Math.min(COURT_WIDTH_CM - PLAYER_RADIUS_CM, pos.x)),
        y: Math.max(PLAYER_RADIUS_CM, Math.min(HALF_COURT_HEIGHT_CM - PLAYER_RADIUS_CM, pos.y)),
    };
}

const initialPlay: Play = {
    id: 'play-1',
    title: 'Hello Sendoh!',
    players: [{
        id: 'player1',
        number: '1',
        team: 'offense',
        position: { x:750, y:700 }
        }
    ]
}

interface PlayStore {
    play: Play;
    movePlayer: (playerId: string, position: Point) => void;
}

export const usePlayStore = create<PlayStore>()((set) => ({

        play: initialPlay,

        movePlayer: (playerId, newPosition)=>
            set((state) => ({
                play: {
                    ...state.play,
                players: state.play.players.map(( player ) => 
                player.id === playerId ? { ...player, position: clampToCourt(newPosition) } : player
            ),
        },
    })),
}));
