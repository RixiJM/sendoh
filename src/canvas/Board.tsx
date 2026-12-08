import { Stage, Layer, Circle } from 'react-konva';
import { calculateCourtTransform, courtToScreen } from '../core/coordinates';
import { usePlayStore } from '../store/usePlayStore';
import { CourtBackground, getCourtImageBounds } from './CourtBackground';
import { PlayerToken } from './playerToken';
import { PLAYER_RADIUS_CM } from '../core/courtConstants';

export function Board(){

    const play = usePlayStore((state) => state.play);
    const movePlayer = usePlayStore((state) => state.movePlayer);
    const intuitiveMode = usePlayStore((state) => state.intuitiveMode);
    const ballCarrier = play.players.find((p) => p.id === play.ballCarrierId);

    const width = 900;
    const height = 700;
    const transform = calculateCourtTransform(width, height);
    const bounds = getCourtImageBounds(transform);
    const carrierScreenPos = ballCarrier ? courtToScreen(ballCarrier.position, transform) : null;
    const playerRadiusPx = PLAYER_RADIUS_CM * transform.scale;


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
        {carrierScreenPos && intuitiveMode && (
          <Circle
            x={carrierScreenPos.x + playerRadiusPx * 0.75}
            y={carrierScreenPos.y + playerRadiusPx * 0.75}
            radius={playerRadiusPx * 0.45}
            fill={'#f97316'}
            stroke={'#1c1c1c'}
            strokeWidth={1.5}
            listening={false}
          />
        )}
      </Layer>
    </Stage>
  );
}


