import { create } from 'zustand';
import type { Play, Point} from '../core/types';
import { COURT_WIDTH_CM, HALF_COURT_HEIGHT_CM, PLAYER_RADIUS_CM } from '../core/courtConstants';



function clampToCourt(pos: {x: number, y: number}) {
    return {
        x: Math.max(PLAYER_RADIUS_CM, Math.min(COURT_WIDTH_CM - PLAYER_RADIUS_CM, pos.x)),
        y: Math.max(PLAYER_RADIUS_CM, Math.min(HALF_COURT_HEIGHT_CM - PLAYER_RADIUS_CM, pos.y)),
    };
}

const initialPlay: Play = {
    id: '5-out',
    title: 'Hello Sendoh!',
    ballCarrierId: 'player1',
    players: [{
        id: 'player1',
        number: '1',
        team: 'offense',
        position: { x:750, y:800 }},
        {id: 'player2',
        number: '2',
        team: 'offense',
        position: { x:350, y:700 }
        },
        {
        id: 'player3',
        number: '3',
        team: 'offense',
        position: { x:1150, y:700 }},
        {
        id: 'player4',
        number: '4',
        team: 'offense',
        position: { x:50, y:120 }},
        {
        id: 'player5',
        number: '5',
        team: 'offense',
        position: { x:1450, y:120 }}
    ]
}

interface PlayStore {
    play: Play;
    movePlayer: (playerId: string, position: Point) => void;
    intuitiveMode: boolean;
    toggleIntuitiveMode: () => void;
    setBallCarrier: (playerId: string | null) => void;
}

export const usePlayStore = create<PlayStore>()((set) => ({

        play: initialPlay,
        intuitiveMode: false,

        movePlayer: (playerId, newPosition)=>
            set((state) => ({
                play: {
                    ...state.play,
                players: state.play.players.map(( player ) => 
                player.id === playerId ? { ...player, position: clampToCourt(newPosition) } : player
                ),
            },
        })),
        toggleIntuitiveMode: ()=>
            set((state) => ({
                intuitiveMode: !state.intuitiveMode, 
            })),
        setBallCarrier: (playerId) =>
            set((state) => ({
                play: {
                    ...state.play,
                ballCarrierId: playerId,
            },
        })),
}));
