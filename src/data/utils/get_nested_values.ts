/**
 * Safely retrieves the value of a nested property from an object using a dot-separated path.
 *
 * @param {object} obj - The object from which to retrieve the value.
 * @param {string} path - The dot-separated string path representing the nested property (e.g., "user.name.first").
 * @returns {*} - The value found at the specified path, or `undefined` if any part of the path does not exist.
 *
 * @example
 * const obj = { user: { name: { first: "Alice" } } };
 * getNestedValue(obj, "user.name.first"); // returns "Alice"
 *
 * @example
 * getNestedValue(obj, "user.age"); // returns undefined
 */
export const getNestedValue = (obj: any, path: string) => {
    return path.split(".").reduce((acc, part) => acc?.[part], obj);
  };