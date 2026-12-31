/**
 * Browser tsconfig has no @types/node — declare only what lab/Node loaders need.
 */
declare module "node:module" {
  export function createRequire(url: string | URL): (id: string) => unknown;
}
