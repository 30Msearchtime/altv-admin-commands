/**
 * Exports of the official alt:V "chat" resource used by this script
 */
declare module 'alt:chat' {
  import type { Player } from 'alt-server';

  export function registerCmd(
    cmd: string,
    callback: (player: Player, args: string[]) => void
  ): void;

  export function send(player: Player, message: string): void;
}
