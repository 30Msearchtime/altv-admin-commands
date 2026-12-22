import * as alt from 'alt-server';
import { PermissionManager } from '../utils/permissions.js';

export function tpCommand(player: alt.Player, args: string[]): void {
  if (!PermissionManager.hasPermission(player, 'tp')) {
    PermissionManager.sendError(player, 'You do not have permission for this command!');
    return;
  }
  
  if (args.length < 3) {
    PermissionManager.sendError(player, 'Usage: /tp [x] [y] [z]');
    return;
  }
  
  // Allow comma separated input such as "/tp 100, 200, 72"
  const [x, y, z] = args.slice(0, 3).map(arg => Number(arg.replace(/,$/, '') || NaN));
  
  if (![x, y, z].every(Number.isFinite)) {
    PermissionManager.sendError(player, 'Invalid coordinates! Use numbers.');
    return;
  }
  
  try {
    player.pos = new alt.Vector3(x, y, z);
    PermissionManager.sendSuccess(player, `Teleported to: X:${x.toFixed(2)} Y:${y.toFixed(2)} Z:${z.toFixed(2)}`);
    PermissionManager.log(player, 'tp', args);
  } catch (err) {
    PermissionManager.sendError(player, 'Failed to teleport. Player may be in an invalid state.');
    alt.logError(`[Admin Commands] tpCommand error: ${err}`);
  }
}
