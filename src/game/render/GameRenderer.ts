import type { RenderPose } from '../animation/MarcosAnimator';
import type { SpriteLoader } from '../animation/SpriteLoader';
import { ARENA_PALETTE } from '../config';
import type { ArenaConfig, PlayerState } from '../types';
import type { ChimneySmoke } from '../world/ChimneySmoke';
import { HOUSE_MARCOS_META, WORLD_TILE_COUNT, tileSrc } from '../world/worldAssets';
import type { GeneratedWorld, WorldCrab, WorldProp } from '../world/worldMap';
import type { ParticlePool } from './ParticlePool';

interface DrawableItem {
  sortY: number;
  draw: () => void;
}

/**
 * Renderizador 2.5D top-down (visão 3/4 estilo Harvest Moon / Zelda).
 * Renderiza o mundo completo com culling de viewport (60fps no celular):
 * - Chão com grama, caminhos, horta arável, lago sereno, praia leste e oceano.
 * - Ondas animadas no oceano, arrebentação animada na praia e brilhos na água.
 * - Píer de madeira sobre as ondas, conchas, flores, tocos e rochas costeiras.
 * - Y-sorting real entre personagem (Marcos/Clara), Casa de Marcos, cercas, pedras e caranguejos.
 * - Fumaça animada subindo da chaminé da casa de Marcos.
 */
export class GameRenderer {
  private cameraX = 0;
  private cameraY = 0;
  private initializedCamera = false;

  public resetCamera(
    playerX: number,
    playerY: number,
    viewportWidth: number,
    viewportHeight: number,
    arena: ArenaConfig,
  ): void {
    const clamped = this.clampCamera(playerX, playerY, viewportWidth, viewportHeight, arena);
    this.cameraX = clamped.x;
    this.cameraY = clamped.y;
    this.initializedCamera = true;
  }

  public updateCamera(
    dt: number,
    player: PlayerState,
    viewportWidth: number,
    viewportHeight: number,
    arena: ArenaConfig,
  ): void {
    const facingRight =
      player.facing === 'right' ||
      player.facing === 'down_right' ||
      player.facing === 'up_right';
    const facingLeft =
      player.facing === 'left' ||
      player.facing === 'down_left' ||
      player.facing === 'up_left';
    const facingDown =
      player.facing === 'down' ||
      player.facing === 'down_right' ||
      player.facing === 'down_left';
    const facingUp =
      player.facing === 'up' ||
      player.facing === 'up_right' ||
      player.facing === 'up_left';
    const lookX = facingRight ? 26 : facingLeft ? -26 : 0;
    const lookY = facingDown ? 18 : facingUp ? -18 : 0;

    const target = this.clampCamera(
      player.x + lookX,
      player.y + lookY,
      viewportWidth,
      viewportHeight,
      arena,
    );

    if (!this.initializedCamera) {
      this.cameraX = target.x;
      this.cameraY = target.y;
      this.initializedCamera = true;
    } else {
      const followRate = 1 - Math.exp(-7.5 * dt);
      this.cameraX += (target.x - this.cameraX) * followRate;
      this.cameraY += (target.y - this.cameraY) * followRate;
    }
  }

  public render(
    ctx: CanvasRenderingContext2D,
    viewportWidth: number,
    viewportHeight: number,
    arena: ArenaConfig,
    player: PlayerState,
    pose: RenderPose,
    sprites: SpriteLoader,
    particles: ParticlePool,
    world: GeneratedWorld,
    smoke: ChimneySmoke,
    worldTime: number,
  ): void {
    const screenCenterX = viewportWidth * 0.5;
    const screenCenterY = viewportHeight * 0.48;
    const camX = Math.round(this.cameraX);
    const camY = Math.round(this.cameraY);

    // 1. Fundo oceânico/costeiro natural fora dos limites do mapa
    const bgGrad = ctx.createLinearGradient(0, 0, viewportWidth, 0);
    bgGrad.addColorStop(0, '#275E7A');
    bgGrad.addColorStop(0.55, '#2E7293');
    bgGrad.addColorStop(1, '#347EA0');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, viewportWidth, viewportHeight);

    const originLeft = Math.round(screenCenterX - arena.width * 0.5 - camX);
    const originTop = Math.round(screenCenterY - arena.height * 0.5 - camY);
    const ts = world.tileSize;
    const cols = world.cols;
    const rows = world.rows;

    // 2. Borda natural elevada (falésia/bevel) nos lados oeste, norte e sul
    this.drawIslandBorder(ctx, originLeft, originTop, arena, viewportWidth, viewportHeight);

    ctx.imageSmoothingEnabled = false;

    // Faixa visível de tiles (culling estrito por viewport)
    const cStart = Math.max(0, Math.floor((0 - originLeft) / ts) - 1);
    const cEnd = Math.min(cols, Math.ceil((viewportWidth - originLeft) / ts) + 1);
    const rStart = Math.max(0, Math.floor((0 - originTop) / ts) - 1);
    const rEnd = Math.min(rows, Math.ceil((viewportHeight - originTop) / ts) + 1);

    // 3. Camada base opaca + transições (caminhos, horta, transição grama->areia)
    for (let r = rStart; r < rEnd; r += 1) {
      const ty = originTop + r * ts;
      const rowOffset = r * cols;
      for (let c = cStart; c < cEnd; c += 1) {
        const idx = rowOffset + c;
        const tx = originLeft + c * ts;

        const baseImg = sprites.getImage(world.baseTiles[idx]);
        if (baseImg) {
          ctx.drawImage(baseImg, tx, ty, ts, ts);
        } else {
          ctx.fillStyle = c >= 46 ? '#D9BA7C' : '#6F9F4A';
          ctx.fillRect(tx, ty, ts, ts);
        }

        const ov = world.overlays[idx];
        if (ov) {
          const ovImg = sprites.getImage(ov.src);
          if (ovImg) {
            if (ov.alpha !== undefined && ov.alpha < 1) {
              ctx.save();
              ctx.globalAlpha = ov.alpha;
              ctx.drawImage(ovImg, tx, ty, ts, ts);
              ctx.restore();
            } else {
              ctx.drawImage(ovImg, tx, ty, ts, ts);
            }
          }
        }
      }
    }

    // 4. Ondas animadas no oceano aberto (leste)
    this.drawAnimatedOceanWaves(
      ctx,
      world,
      sprites,
      originLeft,
      originTop,
      cStart,
      cEnd,
      rStart,
      rEnd,
      ts,
      worldTime,
    );

    // 5. Arrebentação animada na praia (leste) + brilho sutil da maré
    this.drawAnimatedShoreWaves(
      ctx,
      world,
      sprites,
      originLeft,
      originTop,
      cStart,
      cEnd,
      rStart,
      rEnd,
      ts,
      worldTime,
    );

    // 7. Props de chão (incluindo o píer de madeira sobre as ondas, flores, conchas e pedras)
    for (let i = 0; i < world.props.length; i += 1) {
      const prop = world.props[i];
      if (prop.layer !== 'ground') continue;
      this.drawPropIfVisible(ctx, prop, sprites, screenCenterX, screenCenterY, camX, camY, viewportWidth, viewportHeight);
    }

    // 8. Poeira de passos / pulo / pouso e sombra de contato ancorada ao chão
    particles.render(ctx, screenCenterX, screenCenterY, camX, camY);
    this.drawContactShadow(ctx, screenCenterX, screenCenterY, camX, camY, player);

    // 9. Camada intermediária com Y-sorting real (Casa de Marcos, personagem, cercas, rochas, caranguejos)
    const drawList: DrawableItem[] = [];

    // Personagem ativo (Marcos ou Clara)
    drawList.push({
      sortY: player.y,
      draw: () => this.drawCharacter(ctx, screenCenterX, screenCenterY, camX, camY, player, pose, sprites),
    });

    // Casa de Marcos centralizada
    const houseDrawW = Math.round(HOUSE_MARCOS_META.width * HOUSE_MARCOS_META.scale);
    const houseDrawH = Math.round(HOUSE_MARCOS_META.height * HOUSE_MARCOS_META.scale);
    const houseSx = Math.round(screenCenterX + HOUSE_MARCOS_META.worldX - camX - houseDrawW * 0.5);
    const houseSy = Math.round(screenCenterY + HOUSE_MARCOS_META.worldBaseY - camY - houseDrawH);
    if (
      houseSx + houseDrawW >= -40 &&
      houseSx <= viewportWidth + 40 &&
      houseSy + houseDrawH >= -40 &&
      houseSy <= viewportHeight + 40
    ) {
      drawList.push({
        sortY: HOUSE_MARCOS_META.sortY,
        draw: () => {
          const houseImg = sprites.getImage(HOUSE_MARCOS_META.src);
          if (houseImg) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(houseImg, houseSx, houseSy, houseDrawW, houseDrawH);
          }
        },
      });
    }

    // Props sólidos (cercas, tocos, rochas, troncos)
    for (let i = 0; i < world.props.length; i += 1) {
      const prop = world.props[i];
      if (prop.layer !== 'solid') continue;
      const sx = Math.round(screenCenterX + prop.x - camX - prop.width * 0.5);
      const sy = Math.round(screenCenterY + prop.y - camY - prop.height);
      if (
        sx + prop.width < -24 ||
        sx > viewportWidth + 24 ||
        sy + prop.height < -24 ||
        sy > viewportHeight + 24
      ) {
        continue;
      }
      drawList.push({
        sortY: prop.y,
        draw: () => {
          const img = sprites.getImage(prop.src);
          if (img) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, sx, sy, prop.width, prop.height);
          }
        },
      });
    }

    // Caranguejos animados passeando na praia
    for (let i = 0; i < world.crabs.length; i += 1) {
      const crab = world.crabs[i];
      const cx = Math.round(screenCenterX + crab.x - camX);
      const cy = Math.round(screenCenterY + crab.y - camY);
      if (cx < -48 || cx > viewportWidth + 48 || cy < -48 || cy > viewportHeight + 48) {
        continue;
      }
      drawList.push({
        sortY: crab.y,
        draw: () => this.drawCrab(ctx, crab, cx, cy, sprites),
      });
    }

    drawList.sort((a, b) => a.sortY - b.sortY);
    for (let i = 0; i < drawList.length; i += 1) {
      drawList[i].draw();
    }

    // 10. Fumaça animada subindo da chaminé da casa de Marcos
    smoke.render(ctx, screenCenterX, screenCenterY, camX, camY);
  }

  private drawIslandBorder(
    ctx: CanvasRenderingContext2D,
    originLeft: number,
    originTop: number,
    arena: ArenaConfig,
    viewportWidth: number,
    viewportHeight: number,
  ): void {
    const w = arena.width;
    const h = arena.height;
    const bevel = arena.frontBevelHeight;

    // Sombra suave da ilha na borda sul/oeste
    ctx.fillStyle = 'rgba(12, 34, 48, 0.34)';
    ctx.fillRect(originLeft - 14, originTop + h + bevel - 6, w + 14, 18);

    // Penhasco frontal ao sul (exceto trecho extremo leste do mar)
    const cliffW = Math.max(0, w - 640);
    const sideGrad = ctx.createLinearGradient(0, originTop + h - 4, 0, originTop + h + bevel);
    sideGrad.addColorStop(0, '#78573B');
    sideGrad.addColorStop(0.55, '#5E422C');
    sideGrad.addColorStop(1, '#3E2A1D');
    ctx.fillStyle = sideGrad;
    ctx.fillRect(originLeft - 8, originTop + h - 2, cliffW + 8, bevel + 2);

    // Borda de terra/grama contornando oeste e norte quando visível
    if (originLeft > -24 && originLeft < viewportWidth + 24) {
      ctx.fillStyle = '#4B6E34';
      ctx.fillRect(originLeft - 8, originTop - 8, 10, h + 10);
      ctx.fillStyle = '#5E422C';
      ctx.fillRect(originLeft - 14, originTop - 2, 6, h + bevel);
    }
    if (originTop > -24 && originTop < viewportHeight + 24) {
      ctx.fillStyle = '#4B6E34';
      ctx.fillRect(originLeft - 8, originTop - 8, cliffW + 8, 10);
    }

    // Extensão suave da água no leste para além do limite direito do mapa
    const eastEdge = originLeft + w;
    if (eastEdge < viewportWidth) {
      ctx.fillStyle = '#337C9C';
      ctx.fillRect(eastEdge, originTop, viewportWidth - eastEdge, h);
    }
  }

  private drawAnimatedOceanWaves(
    ctx: CanvasRenderingContext2D,
    world: GeneratedWorld,
    sprites: SpriteLoader,
    originLeft: number,
    originTop: number,
    cStart: number,
    cEnd: number,
    rStart: number,
    rEnd: number,
    ts: number,
    worldTime: number,
  ): void {
    const waveFrames = WORLD_TILE_COUNT.seaWave;
    for (let i = 0; i < world.oceanTiles.length; i += 1) {
      const tile = world.oceanTiles[i];
      if (tile.col < cStart || tile.col >= cEnd || tile.row < rStart || tile.row >= rEnd) {
        continue;
      }
      const tx = originLeft + tile.col * ts;
      const ty = originTop + tile.row * ts;

      // Ondas suaves contínuas (sem linhas duras entre tiles)
      const phase = worldTime * 3.2;
      const frameIdx = Math.floor(phase) % waveFrames;
      const waveImg = sprites.getImage(tileSrc('sea_wave', frameIdx));
      if (waveImg) {
        ctx.save();
        ctx.globalAlpha = 0.22;
        ctx.drawImage(waveImg, 0, 0, 80, 80, tx, ty, ts, ts);
        ctx.restore();
      }

      // Pequenos reflexos pixel-art cintilando no oceano
      const sparkle = Math.sin(worldTime * 2.6 + tile.col * 2.13 + tile.row * 3.71);
      if (sparkle > 0.84) {
        const a = (sparkle - 0.84) / 0.16;
        ctx.fillStyle = `rgba(235, 252, 255, ${(a * 0.68).toFixed(2)})`;
        const sx = tx + 16 + ((tile.col * 29 + tile.row * 17) % 44);
        const sy = ty + 14 + ((tile.col * 13 + tile.row * 31) % 46);
        ctx.fillRect(sx, sy, 6, 3);
        ctx.fillRect(sx + 2, sy - 2, 2, 7);
      }
    }
  }

  private drawAnimatedShoreWaves(
    ctx: CanvasRenderingContext2D,
    world: GeneratedWorld,
    sprites: SpriteLoader,
    originLeft: number,
    originTop: number,
    cStart: number,
    cEnd: number,
    rStart: number,
    rEnd: number,
    ts: number,
    worldTime: number,
  ): void {
    const shoreFrames = WORLD_TILE_COUNT.shoreWave;
    const shimmerFrames = WORLD_TILE_COUNT.shimmer;
    // Fase sincronizada para que todos os trechos da água se movam como uma linha contínua sem quebras
    const shoreIdx = Math.floor(worldTime * 3.6) % shoreFrames;
    const shimIdx = Math.floor(worldTime * 3.2) % shimmerFrames;
    const shoreImg = sprites.getImage(tileSrc('shore_wave', shoreIdx));
    const shimImg = sprites.getImage(tileSrc('shimmer', shimIdx));

    for (let i = 0; i < world.shoreWaveRows.length; i += 1) {
      const tile = world.shoreWaveRows[i];
      if (tile.col < cStart || tile.col >= cEnd || tile.row < rStart || tile.row >= rEnd) {
        continue;
      }
      const cx = originLeft + tile.col * ts + ts * 0.5;
      const cy = originTop + tile.row * ts + ts * 0.5;

      // Rotacionado +90°: areia à esquerda e água/espuma contínua à direita
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI * 0.5);

      if (shoreImg) {
        ctx.globalAlpha = 0.38;
        ctx.drawImage(shoreImg, -ts * 0.5, -ts * 0.5, ts, ts);
      }

      if (shimImg) {
        ctx.globalAlpha = 0.24;
        ctx.drawImage(shimImg, -ts * 0.5, -ts * 0.5, ts, ts);
      }

      ctx.restore();
    }
  }

  private drawPropIfVisible(
    ctx: CanvasRenderingContext2D,
    prop: WorldProp,
    sprites: SpriteLoader,
    screenCenterX: number,
    screenCenterY: number,
    camX: number,
    camY: number,
    viewportWidth: number,
    viewportHeight: number,
  ): void {
    const sx = Math.round(screenCenterX + prop.x - camX - prop.width * 0.5);
    const sy = Math.round(screenCenterY + prop.y - camY - prop.height);
    if (
      sx + prop.width < -16 ||
      sx > viewportWidth + 16 ||
      sy + prop.height < -16 ||
      sy > viewportHeight + 16
    ) {
      return;
    }
    const img = sprites.getImage(prop.src);
    if (img) {
      ctx.drawImage(img, sx, sy, prop.width, prop.height);
    }
  }

  private drawCrab(
    ctx: CanvasRenderingContext2D,
    crab: WorldCrab,
    screenX: number,
    screenY: number,
    sprites: SpriteLoader,
  ): void {
    // Sombra mínima sob o caranguejo
    ctx.fillStyle = 'rgba(72, 48, 22, 0.25)';
    ctx.beginPath();
    ctx.ellipse(screenX, screenY + 2, 13, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const frameSrc =
      crab.state === 'walk'
        ? tileSrc('crab_walk', Math.floor(crab.animTime * 9) % WORLD_TILE_COUNT.crabWalk)
        : tileSrc('crab_idle', Math.floor(crab.animTime * 3.8) % WORLD_TILE_COUNT.crabIdle);
    const img = sprites.getImage(frameSrc);
    if (!img) return;

    const drawW = 36;
    const drawH = 30;
    ctx.save();
    ctx.translate(screenX, screenY);
    if (crab.vx < 0) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, -drawW * 0.5, -drawH + 4, drawW, drawH);
    ctx.restore();
  }

  private drawContactShadow(
    ctx: CanvasRenderingContext2D,
    screenCenterX: number,
    screenCenterY: number,
    camX: number,
    camY: number,
    player: PlayerState,
  ): void {
    const sx = screenCenterX + player.x - camX;
    const sy = screenCenterY + player.y - camY + 2;
    const normalized = Math.min(1, player.z / 110);

    const rx = 20 - normalized * 7;
    const ry = 7 - normalized * 2.5;
    const alpha = 0.28 * (1 - normalized * 0.65);

    ctx.fillStyle = `rgba(${ARENA_PALETTE.shadowColor}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawCharacter(
    ctx: CanvasRenderingContext2D,
    screenCenterX: number,
    screenCenterY: number,
    camX: number,
    camY: number,
    player: PlayerState,
    pose: RenderPose,
    sprites: SpriteLoader,
  ): void {
    const drawX = Math.round(screenCenterX + player.x - camX);
    const drawY = Math.round(screenCenterY + player.y - camY - player.z + pose.bobOffsetY);

    const img = sprites.getImage(pose.frame.src);

    ctx.save();
    ctx.translate(drawX, drawY);
    ctx.scale(pose.flipX ? -pose.scaleX : pose.scaleX, pose.scaleY);

    if (img) {
      ctx.imageSmoothingEnabled = false;
      const drawW = Math.round(pose.frame.width * pose.spriteScale);
      const drawH = Math.round(pose.frame.height * pose.spriteScale);
      ctx.drawImage(img, Math.round(-drawW * 0.5), -drawH + 2, drawW, drawH);
    } else {
      ctx.fillStyle = pose.fallbackBodyColor;
      ctx.fillRect(-16, -86, 32, 86);
      ctx.fillStyle = '#E5B28A';
      ctx.fillRect(-14, -86, 28, 28);
    }

    ctx.restore();
  }

  private clampCamera(
    desiredX: number,
    desiredY: number,
    viewportWidth: number,
    viewportHeight: number,
    arena: ArenaConfig,
  ): { x: number; y: number } {
    const marginX = 48;
    const marginTop = 48;
    const marginBottom = arena.frontBevelHeight + 48;

    const maxOffsetX = Math.max(0, arena.width * 0.5 + marginX - viewportWidth * 0.5);
    const maxOffsetYTop = Math.max(0, arena.height * 0.5 + marginTop - viewportHeight * 0.48);
    const maxOffsetYBottom = Math.max(0, arena.height * 0.5 + marginBottom - viewportHeight * 0.52);

    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, desiredX)),
      y: Math.max(-maxOffsetYTop, Math.min(maxOffsetYBottom, desiredY)),
    };
  }
}
