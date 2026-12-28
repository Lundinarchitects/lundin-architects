import data from './services.json';

export type Service = (typeof data.services)[number];
export const servicesPage = data;
export const services: Service[] = data.services;

/** Projects store service titles (e.g. "Lake Homes & Cabins"); look one up by title or id. */
export function serviceById(key: string): Service | undefined {
  return services.find((s) => s.title === key || s.id === key);
}
