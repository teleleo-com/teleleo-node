import { BaseClient, type ClientOptions } from './core.js';
import { createResources, type Resources } from './resources/index.js';

/**
 * Client for the Teleleo API.
 *
 * ```ts
 * import Teleleo from 'teleleo';
 *
 * const client = new Teleleo(); // reads TELELEO_API_KEY
 * for await (const dongle of client.dongles.list()) {
 *   console.log(dongle.dongle_id, dongle.name);
 * }
 * ```
 */
export interface Teleleo extends Resources {}

export class Teleleo extends BaseClient {
  constructor(options: ClientOptions = {}) {
    super(options);
    Object.assign(this, createResources(this));
  }

  /**
   * A copy of the client with some options changed. The copy keeps the key of this client unless `apiKey` is
   * given a value: a string, or `null` for a copy without a key. `apiKey: undefined` keeps the key and never
   * reads `TELELEO_API_KEY` again.
   *
   * ```ts
   * await client.withOptions({ timeout: 5_000, maxRetries: 0 }).dongles.list();
   * ```
   */
  withOptions(options: ClientOptions): Teleleo {
    return new Teleleo({
      ...this._options,
      baseURL: this.baseURL,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      ...options,
      // An explicit `apiKey: undefined` must not drop the inherited key and fall back to the environment.
      apiKey: options.apiKey !== undefined ? options.apiKey : this.apiKey,
      defaultHeaders: { ...this._options.defaultHeaders, ...options.defaultHeaders },
    });
  }
}
