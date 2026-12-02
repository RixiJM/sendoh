import { useState, useEffect } from 'react';
import { Image } from 'react-konva';
import { COURT_WIDTH_CM, HALF_COURT_HEIGHT_CM} from '../core/courtConstants';
import { courtToScreen } from '../core/coordinates';
import { type ViewportTransform } from '../core/types';

export interface ImageBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}
// Calcula el rectángulo de la imagen en pantalla compensando los márgenes externos ("SENDOH")
// para que las líneas blancas internas coincidan exacto con los 1500x1400 cm FIBA.
export function getCourtImageBounds(transform: ViewportTransform): ImageBounds {
  const topLeft = courtToScreen({ x: 0, y: 0 }, transform);
  const playableWidth = COURT_WIDTH_CM * transform.scale;
  const playableHeight = HALF_COURT_HEIGHT_CM * transform.scale;

  const width = playableWidth / 0.734;
  const height = playableHeight / 0.976;
  const x = topLeft.x - width * 0.133;
  const y = topLeft.y - height * 0.022;

  return { x, y, width, height };
}

interface CourtBackgroundProps {
  bounds: ImageBounds;
}
//Setea imagen de la cancha
export function CourtBackground({ bounds }: CourtBackgroundProps) {
  const [courtImage, setCourtImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = '/half-court.png';
    img.onload = () => setCourtImage(img);
  }, []);

  return (
    <Image
      image={courtImage || undefined}
      x={bounds.x}
      y={bounds.y}
      width={bounds.width}
      height={bounds.height}
    />
  );
}