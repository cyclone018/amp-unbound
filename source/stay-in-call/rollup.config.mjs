import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);

// The bundled swc minifier drops the IIFE's return value (start/stop) on this CLI version, so skip it.
config.plugins = config.plugins.filter((plugin) => plugin?.name !== 'swc-minify');

export default config;
