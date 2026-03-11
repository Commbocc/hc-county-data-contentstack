export default defineCachedEventHandler(
  async (event) => {
    setResponseHeaders(event, {
      "access-control-allow-origin": "*",
    });

    const contentTypeUid = getRouterParam(event, "content-type-uid");
    const entryUid = getRouterParam(event, "entry-uid");

    if (!contentTypeUid) throw createError({});

    if (!entryUid) throw createError({});

    const { stack } = useContentstackSDK();

    const data = await stack
      .contentType(contentTypeUid)
      .entry(entryUid)
      .fetch<any>();

    return data;
  },
  {
    maxAge: 60 * 60, // 1 hour
  }
);
