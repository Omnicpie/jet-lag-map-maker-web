export const rateLimit = (minIntervalMs: number) => {
  let nextAvailableAt = 0;
  let queue = Promise.resolve();

  return <T>(fn: () => Promise<T>) => {
    const result = queue.then(async () => {
      const wait = Math.max(0, nextAvailableAt - Date.now());

      if (wait > 0) {
        await new Promise((resolve) => setTimeout(resolve, wait));
      }

      nextAvailableAt = Date.now() + minIntervalMs;

      return fn();
    });

    // Keep the queue running even if an individual request fails.
    queue = result.then(
      () => undefined,
      () => undefined,
    );

    return result;
  };
};
