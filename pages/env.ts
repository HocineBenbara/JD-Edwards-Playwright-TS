export function env(name: string): string {
  const value = process.env[name];
  if (!value?.trim()) throw new Error(`Variable manquante dans .env : ${name}`);
  return value;
}
export function missingEnv(names: string[]): string[] {
  return names.filter(name => !process.env[name]?.trim());
}
export const loginVariables = process.env.JDE_AUTO_LANGUAGE?.trim() ? ['JDE_URL'] : ['JDE_URL', 'JDE_USER', 'JDE_PASSWORD'];
/** Write scenarios run only on an environment where the owner authorized record creation. */
export const mutationsAllowed = process.env.JDE_ALLOW_MUTATIONS === 'true';
