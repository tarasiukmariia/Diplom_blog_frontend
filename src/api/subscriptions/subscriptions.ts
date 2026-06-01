/**
 *
 */
import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";

import type {
  Subscription,
  SubscriptionStatusResponse,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Get current reader subscriptions
 */
export const getApiSubscriptionsMe = (signal?: AbortSignal) => {
  return customInstance<Subscription[]>({
    url: `/api/subscriptions/me`,
    method: "GET",
    signal,
  });
};

export const getGetApiSubscriptionsMeQueryKey = () => {
  return [`/api/subscriptions/me`] as const;
};

export const getGetApiSubscriptionsMeQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
  TError = unknown,
>(options?: {
  query?: Partial<
    UseQueryOptions<
      Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
      TError,
      TData
    >
  >;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiSubscriptionsMeQueryKey();

  const queryFn: QueryFunction<
    Awaited<ReturnType<typeof getApiSubscriptionsMe>>
  > = ({ signal }) => getApiSubscriptionsMe(signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiSubscriptionsMeQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiSubscriptionsMe>>
>;
export type GetApiSubscriptionsMeQueryError = unknown;

export function useGetApiSubscriptionsMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
  TError = unknown,
>(
  options: {
    query: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
        TError,
        TData
      >
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
          TError,
          Awaited<ReturnType<typeof getApiSubscriptionsMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiSubscriptionsMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
        TError,
        TData
      >
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
          TError,
          Awaited<ReturnType<typeof getApiSubscriptionsMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiSubscriptionsMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
/**
 * @summary Get current reader subscriptions
 */

export function useGetApiSubscriptionsMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsMe>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiSubscriptionsMeQueryOptions(options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Get current reader subscription status for artist
 */
export const getApiSubscriptionsArtistIdMe = (
  artistId: string,
  signal?: AbortSignal,
) => {
  return customInstance<SubscriptionStatusResponse>({
    url: `/api/subscriptions/${artistId}/me`,
    method: "GET",
    signal,
  });
};

export const getGetApiSubscriptionsArtistIdMeQueryKey = (artistId?: string) => {
  return [`/api/subscriptions/${artistId}/me`] as const;
};

export const getGetApiSubscriptionsArtistIdMeQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
  TError = unknown,
>(
  artistId: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
        TError,
        TData
      >
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey =
    queryOptions?.queryKey ??
    getGetApiSubscriptionsArtistIdMeQueryKey(artistId);

  const queryFn: QueryFunction<
    Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>
  > = ({ signal }) => getApiSubscriptionsArtistIdMe(artistId, signal);

  return {
    queryKey,
    queryFn,
    enabled: !!artistId,
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiSubscriptionsArtistIdMeQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>
>;
export type GetApiSubscriptionsArtistIdMeQueryError = unknown;

export function useGetApiSubscriptionsArtistIdMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
  TError = unknown,
>(
  artistId: string,
  options: {
    query: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
        TError,
        TData
      >
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
          TError,
          Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiSubscriptionsArtistIdMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
  TError = unknown,
>(
  artistId: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
        TError,
        TData
      >
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
          TError,
          Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiSubscriptionsArtistIdMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
  TError = unknown,
>(
  artistId: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
/**
 * @summary Get current reader subscription status for artist
 */

export function useGetApiSubscriptionsArtistIdMe<
  TData = Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
  TError = unknown,
>(
  artistId: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiSubscriptionsArtistIdMe>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiSubscriptionsArtistIdMeQueryOptions(
    artistId,
    options,
  );

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Subscribe to artist post notifications
 */
export const postApiSubscriptionsArtistId = (
  artistId: string,
  signal?: AbortSignal,
) => {
  return customInstance<SubscriptionStatusResponse>({
    url: `/api/subscriptions/${artistId}`,
    method: "POST",
    signal,
  });
};

export const getPostApiSubscriptionsArtistIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>,
    TError,
    { artistId: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>,
  TError,
  { artistId: string },
  TContext
> => {
  const mutationKey = ["postApiSubscriptionsArtistId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>,
    { artistId: string }
  > = (props) => {
    const { artistId } = props ?? {};

    return postApiSubscriptionsArtistId(artistId);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiSubscriptionsArtistIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>
>;

export type PostApiSubscriptionsArtistIdMutationError = unknown;

/**
 * @summary Subscribe to artist post notifications
 */
export const usePostApiSubscriptionsArtistId = <
  TError = unknown,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>,
      TError,
      { artistId: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiSubscriptionsArtistId>>,
  TError,
  { artistId: string },
  TContext
> => {
  const mutationOptions =
    getPostApiSubscriptionsArtistIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Unsubscribe from artist post notifications
 */
export const deleteApiSubscriptionsArtistId = (artistId: string) => {
  return customInstance<SubscriptionStatusResponse>({
    url: `/api/subscriptions/${artistId}`,
    method: "DELETE",
  });
};

export const getDeleteApiSubscriptionsArtistIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>,
    TError,
    { artistId: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>,
  TError,
  { artistId: string },
  TContext
> => {
  const mutationKey = ["deleteApiSubscriptionsArtistId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>,
    { artistId: string }
  > = (props) => {
    const { artistId } = props ?? {};

    return deleteApiSubscriptionsArtistId(artistId);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiSubscriptionsArtistIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>
>;

export type DeleteApiSubscriptionsArtistIdMutationError = unknown;

/**
 * @summary Unsubscribe from artist post notifications
 */
export const useDeleteApiSubscriptionsArtistId = <
  TError = unknown,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>,
      TError,
      { artistId: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiSubscriptionsArtistId>>,
  TError,
  { artistId: string },
  TContext
> => {
  const mutationOptions =
    getDeleteApiSubscriptionsArtistIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
