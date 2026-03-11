export default defineCachedEventHandler(
  async (event) => {
    // const { stack } = useContentstackSDK();
    // const data = await stack.contentType().find();

    return {};
  },
  {
    maxAge: 24 * 60 * 60, // 1 day
  }
);
