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

import type { PutApiUserMeAvatarBody, User } from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Get current user details
 */
export const getApiUserMe = (signal?: AbortSignal) => {
  return customInstance<User>({ url: `/api/user/me`, method: "GET", signal });
};

export const getGetApiUserMeQueryKey = () => {
  return [`/api/user/me`] as const;
};

export const getGetApiUserMeQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiUserMe>>,
  TError = unknown,
>(options?: {
  query?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof getApiUserMe>>, TError, TData>
  >;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiUserMeQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiUserMe>>> = ({
    signal,
  }) => getApiUserMe(signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiUserMe>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiUserMeQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiUserMe>>
>;
export type GetApiUserMeQueryError = unknown;

export function useGetApiUserMe<
  TData = Awaited<ReturnType<typeof getApiUserMe>>,
  TError = unknown,
>(
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserMe>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiUserMe>>,
          TError,
          Awaited<ReturnType<typeof getApiUserMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiUserMe<
  TData = Awaited<ReturnType<typeof getApiUserMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserMe>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiUserMe>>,
          TError,
          Awaited<ReturnType<typeof getApiUserMe>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiUserMe<
  TData = Awaited<ReturnType<typeof getApiUserMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserMe>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
/**
 * @summary Get current user details
 */

export function useGetApiUserMe<
  TData = Awaited<ReturnType<typeof getApiUserMe>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserMe>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiUserMeQueryOptions(options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Update current user avatar
 */
export const putApiUserMeAvatar = (
  putApiUserMeAvatarBody: PutApiUserMeAvatarBody,
) => {
  const formData = new FormData();
  formData.append(`avatar`, putApiUserMeAvatarBody.avatar);

  return customInstance<User>({
    url: `/api/user/me/avatar`,
    method: "PUT",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
  });
};

export const getPutApiUserMeAvatarMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof putApiUserMeAvatar>>,
    TError,
    { data: PutApiUserMeAvatarBody },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof putApiUserMeAvatar>>,
  TError,
  { data: PutApiUserMeAvatarBody },
  TContext
> => {
  const mutationKey = ["putApiUserMeAvatar"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof putApiUserMeAvatar>>,
    { data: PutApiUserMeAvatarBody }
  > = (props) => {
    const { data } = props ?? {};

    return putApiUserMeAvatar(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PutApiUserMeAvatarMutationResult = NonNullable<
  Awaited<ReturnType<typeof putApiUserMeAvatar>>
>;
export type PutApiUserMeAvatarMutationBody = PutApiUserMeAvatarBody;
export type PutApiUserMeAvatarMutationError = unknown;

/**
 * @summary Update current user avatar
 */
export const usePutApiUserMeAvatar = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof putApiUserMeAvatar>>,
      TError,
      { data: PutApiUserMeAvatarBody },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof putApiUserMeAvatar>>,
  TError,
  { data: PutApiUserMeAvatarBody },
  TContext
> => {
  const mutationOptions = getPutApiUserMeAvatarMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Get user by ID
 */
export const getApiUserId = (id: string, signal?: AbortSignal) => {
  return customInstance<User>({
    url: `/api/user/${id}`,
    method: "GET",
    signal,
  });
};

export const getGetApiUserIdQueryKey = (id?: string) => {
  return [`/api/user/${id}`] as const;
};

export const getGetApiUserIdQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiUserId>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserId>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiUserIdQueryKey(id);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiUserId>>> = ({
    signal,
  }) => getApiUserId(id, signal);

  return {
    queryKey,
    queryFn,
    enabled: !!id,
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiUserId>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiUserIdQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiUserId>>
>;
export type GetApiUserIdQueryError = unknown;

export function useGetApiUserId<
  TData = Awaited<ReturnType<typeof getApiUserId>>,
  TError = unknown,
>(
  id: string,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserId>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiUserId>>,
          TError,
          Awaited<ReturnType<typeof getApiUserId>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiUserId<
  TData = Awaited<ReturnType<typeof getApiUserId>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserId>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiUserId>>,
          TError,
          Awaited<ReturnType<typeof getApiUserId>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiUserId<
  TData = Awaited<ReturnType<typeof getApiUserId>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserId>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
/**
 * @summary Get user by ID
 */

export function useGetApiUserId<
  TData = Awaited<ReturnType<typeof getApiUserId>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiUserId>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiUserIdQueryOptions(id, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Update user by ID
 */
export const putApiUserId = (id: string, user: User) => {
  return customInstance<null>({
    url: `/api/user/${id}`,
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    data: user,
  });
};

export const getPutApiUserIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof putApiUserId>>,
    TError,
    { id: string; data: User },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof putApiUserId>>,
  TError,
  { id: string; data: User },
  TContext
> => {
  const mutationKey = ["putApiUserId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof putApiUserId>>,
    { id: string; data: User }
  > = (props) => {
    const { id, data } = props ?? {};

    return putApiUserId(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PutApiUserIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof putApiUserId>>
>;
export type PutApiUserIdMutationBody = User;
export type PutApiUserIdMutationError = unknown;

/**
 * @summary Update user by ID
 */
export const usePutApiUserId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof putApiUserId>>,
      TError,
      { id: string; data: User },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof putApiUserId>>,
  TError,
  { id: string; data: User },
  TContext
> => {
  const mutationOptions = getPutApiUserIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Delete user by ID
 */
export const deleteApiUserId = (id: string) => {
  return customInstance<null>({ url: `/api/user/${id}`, method: "DELETE" });
};

export const getDeleteApiUserIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiUserId>>,
    TError,
    { id: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiUserId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteApiUserId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiUserId>>,
    { id: string }
  > = (props) => {
    const { id } = props ?? {};

    return deleteApiUserId(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiUserIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiUserId>>
>;

export type DeleteApiUserIdMutationError = unknown;

/**
 * @summary Delete user by ID
 */
export const useDeleteApiUserId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiUserId>>,
      TError,
      { id: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiUserId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationOptions = getDeleteApiUserIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
