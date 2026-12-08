import { Group, Circle, Text } from 'react-konva';
import { PLAYER_RADIUS_CM, TEAM_STYLES } from '../core/courtConstants';
import { courtToScreen, screenToCourt } from '../core/coordinates';
import { type ViewportTransform, type Player } from '../core/types';
import { type ImageBounds } from './CourtBackground';

interface PlayerTokenProps {
  player: Player
  transform: ViewportTransform;
  bounds: ImageBounds;
  hasBall: boolean;
  intuitiveMode: boolean;
  onMove: (playerId: string, newPos: { x: number; y: number }) => void;
}

export function PlayerToken({ player, transform, bounds, hasBall, intuitiveMode, onMove }: PlayerTokenProps) {
  const screenPos = courtToScreen(player.position, transform);
  const radiusPx = PLAYER_RADIUS_CM * transform.scale;
  const teamStyle = TEAM_STYLES[player.team];

  return (
    <Group
      x={screenPos.x}
      y={screenPos.y}
      draggable
      dragBoundFunc={(pos) => ({
        x: Math.max(bounds.x + radiusPx, Math.min(bounds.x + bounds.width - radiusPx, pos.x)),
        y: Math.max(bounds.y + radiusPx, Math.min(bounds.y + bounds.height - radiusPx, pos.y)),
      })}
      onDragEnd={(e) => {
        const newCourtPos = screenToCourt(
          { x: e.target.x(), y: e.target.y() },
          transform
        );
        onMove(player.id, newCourtPos);
      }}
    >
      <Circle
        radius={radiusPx}
        fill={teamStyle.fill}
        stroke={teamStyle.stroke}
        strokeWidth={2}
      />
      <Text
        text={String(player.number ?? '')}
        fontSize={radiusPx * 0.95}
        fontStyle="bold"
        fill={teamStyle.number}
        width={radiusPx * 2}
        height={radiusPx * 2}
        offsetX={radiusPx}
        offsetY={radiusPx}
        align="center"
        verticalAlign="middle"
        listening={false}
      />
      {hasBall && !intuitiveMode && (
      <Circle
        radius={radiusPx + 5}
        stroke={teamStyle.stroke}
        strokeWidth={1.5}
        listening = {false}
        />
      )}
    </Group>
  );
}