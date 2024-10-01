export const clearPayload = (payload) => {
  if (Array.isArray(payload)) {
    // If the payload is an array, filter out falsy values recursively
    return payload
      .map(clearPayload) // Recursively clean each item
      .filter((item) => Boolean(item) || item === 0 || item === ''); // Keep 0 and empty strings
  } else if (typeof payload === 'object' && payload !== null) {
    // If the payload is an object, clean each key recursively
    return Object.fromEntries(
      Object.entries(payload)
        .map(([key, value]) => [key, clearPayload(value)]) // Recursively clean each value
        .filter(([_, value]) => Boolean(value) || value === 0 || value === '')
    );
  }
  // Return the value as is if it's not an array or object
  return payload;
};
