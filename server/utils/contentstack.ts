import contentstack, { Region, ContentType } from "@contentstack/delivery-sdk";
// import type { Entry } from "@contentstack/delivery-sdk";
import { H3Event } from "h3";

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_DELIVERY_TOKEN,
  CONTENTSTACK_ENVIRONMENT,
} = process.env;

export const useContentstackSDK = () => {
  const stack = contentstack.stack({
    apiKey: CONTENTSTACK_API_KEY ?? "",
    deliveryToken: CONTENTSTACK_DELIVERY_TOKEN ?? "",
    environment: CONTENTSTACK_ENVIRONMENT ?? "",
    region: Region.US,
  });

  return { stack, pagination };
};

/**
 *
 * @param this
 * @param event
 * @returns
 */
function pagination(this: Entries, event: H3Event) {
  const query = getQuery(event);

  return (
    this
      //
      .limit(Number(query.limit) ?? 10)
      .skip(Number(query.skip) ?? 0)
  );
}

type GetEntriesOverload = Extract<ContentType["entry"], (...args: []) => any>;
type Entries = ReturnType<GetEntriesOverload>;
