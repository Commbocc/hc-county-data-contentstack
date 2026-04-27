export default defineCachedEventHandler(
  async (event) => {
    setResponseHeaders(event, {
      "access-control-allow-origin": "*",
    });

    const client = useRestClient();

    const path = getRouterParam(event, "path");
    const query = getQuery(event);

    if (!path)
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid Path",
      });

    const data = await client(path, {
      query,
    });

    return data;
  },
  {
    maxAge: 60 * 60, // 1 hour
    shouldBypassCache: (event) => !!getQuery(event).bypassCache,
    shouldInvalidateCache: (event) => !!getQuery(event).invalidateCache,
  }
);
