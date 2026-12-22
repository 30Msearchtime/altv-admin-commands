export interface AdminConfig {
  admins: string[];
  enableLogging: boolean;
  permissions: {
    heal: string[];
    armor: string[];
    car: string[];
    tp: string[];
  };
}

export const config: AdminConfig = {
  // Social Club IDs of all admins, e.g. ["123456789"].
  // The server log shows a player's ID when they try a command without permission.
  admins: [],
  
  enableLogging: true,
  
  // Individual permissions per command (Social Club IDs, empty = all admins)
  permissions: {
    heal: [],
    armor: [],
    car: [],
    tp: []
  }
};
