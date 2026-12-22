import * as alt from 'alt-server';
import * as chat from 'alt:chat';
import { config } from '../../shared/config.js';

export class PermissionManager {

  static isAdmin(player: alt.Player): boolean {
    // Player names can be chosen freely, so admins are matched by Social Club ID
    return config.admins.includes(player.socialID);
  }

  static hasPermission(player: alt.Player, command: keyof typeof config.permissions): boolean {
    if (!this.isAdmin(player)) {
      // Log the ID so the server owner can copy it into the config
      alt.log(`[Admin Commands] Denied /${command} for ${player.name} (socialID: ${player.socialID})`);
      return false;
    }

    const cmdPerms = config.permissions[command];

    // If no specific permissions are set, all admins have access
    if (cmdPerms.length === 0) return true;

    return cmdPerms.includes(player.socialID);
  }

  static log(player: alt.Player, command: string, args: string[]): void {
    if (!config.enableLogging) return;

    const timestamp = new Date().toLocaleString();
    const argsStr = args.length > 0 ? ` with args: ${args.join(', ')}` : '';

    alt.logWarning(`[ADMIN] ${timestamp} - ${player.name} (${player.socialID}) used /${command}${argsStr}`);
  }

  static sendError(player: alt.Player, message: string): void {
    chat.send(player, `{FF0000}[ERROR] ${message}`);
  }

  static sendSuccess(player: alt.Player, message: string): void {
    chat.send(player, `{00FF00}[SUCCESS] ${message}`);
  }
}
