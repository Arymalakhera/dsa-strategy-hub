/**
 * TypeScript wrapper re-exporting ModelCircuitBreaker from ESM core module.
 */
export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF-OPEN';

export interface CircuitBreakerConfig {
  failureThreshold: number;
  windowMs: number;
  cooldownMs: number;
}

export { ModelCircuitBreaker, gemini25CircuitBreaker } from './circuitBreakerCore.js';
