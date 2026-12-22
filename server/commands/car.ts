import * as alt from 'alt-server';
import { PermissionManager } from '../utils/permissions.js';

const SPAWN_DISTANCE = 5;
const DRIVER_SEAT = 1;

export function carCommand(player: alt.Player, args: string[]): void {
  if (!PermissionManager.hasPermission(player, 'car')) {
    PermissionManager.sendError(player, 'You do not have permission for this command!');
    return;
  }

  const modelName = args[0];

  if (!modelName) {
    PermissionManager.sendError(player, 'Usage: /car [model]');
    return;
  }

  try {
    // Calculate position in front of player (rotation is in radians)
    const heading = player.rot.z;
    const { x, y, z } = player.pos;

    // Throws if the model does not exist
    const vehicle = new alt.Vehicle(
      modelName,
      x - Math.sin(heading) * SPAWN_DISTANCE,
      y + Math.cos(heading) * SPAWN_DISTANCE,
      z,
      0, 0, heading
    );
    vehicle.dimension = player.dimension;

    // Place the admin into the driver's seat
    player.setIntoVehicle(vehicle, DRIVER_SEAT);

    PermissionManager.sendSuccess(player, `Vehicle '${modelName}' has been spawned!`);
    PermissionManager.log(player, 'car', args);
  } catch (err) {
    PermissionManager.sendError(player, `Could not spawn vehicle '${modelName}'. Is the model name valid?`);
    alt.logError(`[Admin Commands] carCommand error: ${err}`);
  }
}
