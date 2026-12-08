import { Stage, Layer } from 'react-konva';
import { calculateCourtTransform } from '../core/coordinates';
import { usePlayStore } from '../store/usePlayStore';
import { CourtBackground, getCourtImageBounds } from './CourtBackground';
import { PlayerToken } from './playerToken';

export function Board(){

    const play = usePlayStore((state) => state.play);
    const movePlayer = usePlayStore((state) => state.movePlayer);
    const intuitiveMode = usePlayStore((state) => state.intuitiveMode);

    const width = 900;
    const height = 700;
    const transform = calculateCourtTransform(width, height);
    const bounds = getCourtImageBounds(transform);


    return (
    <Stage width={width} height={height}>
      <Layer>
        <CourtBackground bounds={bounds}/>
        {play.players.map((player) => (
            <PlayerToken
                key={player.id}
                player={player}
                transform={transform}
                bounds={bounds}
                hasBall={player.id === play.ballCarrierId}
                intuitiveMode={intuitiveMode}
                onMove={movePlayer}
            />
        ))}
      </Layer>
    </Stage>
  );
}


