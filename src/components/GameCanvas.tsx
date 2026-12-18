import { useEffect, useRef } from 'react';
import { GameEngine, type GameEngineCallbacks } from '../game/GameEngine';

interface GameCanvasProps {
  callbacks: GameEngineCallbacks;
  onEngineReady: (engine: GameEngine | null) => void;
}

/**
 * Container isolado do Canvas 2D.
 * Evita que atualizações de estado do React recriem ou interrompam o loop 60fps.
 */
export function GameCanvas({ callbacks, onEngineReady }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const callbacksRef = useRef<GameEngineCallbacks>(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new GameEngine(canvas, {
      onTelemetry: (snapshot) => callbacksRef.current.onTelemetry?.(snapshot),
      onModeRequest: (action) => callbacksRef.current.onModeRequest?.(action),
      onMuteChange: (muted) => callbacksRef.current.onMuteChange?.(muted),
    });

    engine.start();
    onEngineReady(engine);

    return () => {
      onEngineReady(null);
      engine.destroy();
    };
  }, [onEngineReady]);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="block h-full w-full touch-none"
        aria-label="Área de teste de movimentação do personagem Marcos"
      />
    </div>
  );
}
