export default defineCachedEventHandler(
  async (event) => {
    setResponseHeaders(event, {
      "access-control-allow-origin": "*",
    });

    const contentTypeUid = getRouterParam(event, "content-type-uid");

    if (!contentTypeUid) throw createError({});

    const { stack, pagination } = useContentstackSDK();

    const query = pagination.bind(
      //
      stack.contentType(contentTypeUid).entry()
      // .includeEmbeddedItems()
      // .only(path?.toString()!)
    )(event);

    const data = await query.find();

    return data;
  },
  {
    maxAge: 60 * 60, // 1 hour
  }
);
