export function createStore(initial = []) {
  const items = initial.map((item) => ({ ...item }));
  let nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  return {
    list() {
      return items.map((item) => ({ ...item }));
    },

    add(name) {
      if (typeof name !== "string" || name.trim() === "") {
        const error = new Error("El nombre es obligatorio");
        error.status = 400;
        throw error;
      }

      const item = { id: nextId, name: name.trim() };
      nextId += 1;
      items.push(item);
      return { ...item };
    },
  };
}
