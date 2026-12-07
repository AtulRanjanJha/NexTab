const types = new Map();
export const registerComponent = (type, def) => types.set(type, def);
export const getComponent = type => types.get(type);
export const listComponents = () => [...types.entries()];
