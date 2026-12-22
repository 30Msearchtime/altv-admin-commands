import * as alt from 'alt-server';
import * as chat from 'alt:chat';
import { healCommand } from './commands/heal.js';
import { armorCommand } from './commands/armor.js';
import { carCommand } from './commands/car.js';
import { tpCommand } from './commands/tp.js';

const commands = {
  heal: healCommand,
  armor: armorCommand,
  car: carCommand,
  tp: tpCommand
};

for (const [name, handler] of Object.entries(commands)) {
  chat.registerCmd(name, handler);
}

alt.log(`[Admin Commands] Successfully loaded ${Object.keys(commands).length} admin commands`);
