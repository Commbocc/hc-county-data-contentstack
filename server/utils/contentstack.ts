import { H3Event } from "h3";

const {
  CONTENTSTACK_API_KEY,
  CONTENTSTACK_DELIVERY_TOKEN,
  CONTENTSTACK_ENVIRONMENT,
} = process.env;

export const useRestClient = () => {
  const client = $fetch.create({
    baseURL: "https://cdn.contentstack.io/v3",
    headers: {
      api_key: CONTENTSTACK_API_KEY || "",
      access_token: CONTENTSTACK_DELIVERY_TOKEN || "",
      environment: CONTENTSTACK_ENVIRONMENT || "",
    },
  });

  return client;
};

export const forbiddenEventHandler = () =>
  defineEventHandler((_event: H3Event) => {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden",
    });
  });
