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
  Complaint,
  GetApiComplaintsParams,
  GetComplaintsResponse,
  PatchApiComplaintsIdBody,
  PostApiComplaintsBody,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Create a new complaint
 */
export const postApiComplaints = (
  postApiComplaintsBody: PostApiComplaintsBody,
  signal?: AbortSignal,
) => {
  return customInstance<Complaint>({
    url: `/api/complaints`,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: postApiComplaintsBody,
    signal,
  });
};

export const getPostApiComplaintsMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiComplaints>>,
    TError,
    { data: PostApiComplaintsBody },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiComplaints>>,
  TError,
  { data: PostApiComplaintsBody },
  TContext
> => {
  const mutationKey = ["postApiComplaints"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiComplaints>>,
    { data: PostApiComplaintsBody }
  > = (props) => {
    const { data } = props ?? {};

    return postApiComplaints(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiComplaintsMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiComplaints>>
>;
export type PostApiComplaintsMutationBody = PostApiComplaintsBody;
export type PostApiComplaintsMutationError = unknown;

/**
 * @summary Create a new complaint
 */
export const usePostApiComplaints = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiComplaints>>,
      TError,
      { data: PostApiComplaintsBody },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiComplaints>>,
  TError,
  { data: PostApiComplaintsBody },
  TContext
> => {
  const mutationOptions = getPostApiComplaintsMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Get all complaints
 */
export const getApiComplaints = (
  params?: GetApiComplaintsParams,
  signal?: AbortSignal,
) => {
  return customInstance<GetComplaintsResponse>({
    url: `/api/complaints`,
    method: "GET",
    params,
    signal,
  });
};

export const getGetApiComplaintsQueryKey = (
  params?: GetApiComplaintsParams,
) => {
  return [`/api/complaints`, ...(params ? [params] : [])] as const;
};

export const getGetApiComplaintsQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiComplaints>>,
  TError = unknown,
>(
  params?: GetApiComplaintsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiComplaints>>,
        TError,
        TData
      >
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey =
    queryOptions?.queryKey ?? getGetApiComplaintsQueryKey(params);

  const queryFn: QueryFunction<
    Awaited<ReturnType<typeof getApiComplaints>>
  > = ({ signal }) => getApiComplaints(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiComplaints>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiComplaintsQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiComplaints>>
>;
export type GetApiComplaintsQueryError = unknown;

export function useGetApiComplaints<
  TData = Awaited<ReturnType<typeof getApiComplaints>>,
  TError = unknown,
>(
  params: undefined | GetApiComplaintsParams,
  options: {
    query: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiComplaints>>,
        TError,
        TData
      >
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiComplaints>>,
          TError,
          Awaited<ReturnType<typeof getApiComplaints>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiComplaints<
  TData = Awaited<ReturnType<typeof getApiComplaints>>,
  TError = unknown,
>(
  params?: GetApiComplaintsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiComplaints>>,
        TError,
        TData
      >
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiComplaints>>,
          TError,
          Awaited<ReturnType<typeof getApiComplaints>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiComplaints<
  TData = Awaited<ReturnType<typeof getApiComplaints>>,
  TError = unknown,
>(
  params?: GetApiComplaintsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiComplaints>>,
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
 * @summary Get all complaints
 */

export function useGetApiComplaints<
  TData = Awaited<ReturnType<typeof getApiComplaints>>,
  TError = unknown,
>(
  params?: GetApiComplaintsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiComplaints>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiComplaintsQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Update the status of a complaint
 */
export const patchApiComplaintsId = (
  id: string,
  patchApiComplaintsIdBody: PatchApiComplaintsIdBody,
) => {
  return customInstance<Complaint>({
    url: `/api/complaints/${id}`,
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    data: patchApiComplaintsIdBody,
  });
};

export const getPatchApiComplaintsIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof patchApiComplaintsId>>,
    TError,
    { id: string; data: PatchApiComplaintsIdBody },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof patchApiComplaintsId>>,
  TError,
  { id: string; data: PatchApiComplaintsIdBody },
  TContext
> => {
  const mutationKey = ["patchApiComplaintsId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof patchApiComplaintsId>>,
    { id: string; data: PatchApiComplaintsIdBody }
  > = (props) => {
    const { id, data } = props ?? {};

    return patchApiComplaintsId(id, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PatchApiComplaintsIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof patchApiComplaintsId>>
>;
export type PatchApiComplaintsIdMutationBody = PatchApiComplaintsIdBody;
export type PatchApiComplaintsIdMutationError = unknown;

/**
 * @summary Update the status of a complaint
 */
export const usePatchApiComplaintsId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof patchApiComplaintsId>>,
      TError,
      { id: string; data: PatchApiComplaintsIdBody },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof patchApiComplaintsId>>,
  TError,
  { id: string; data: PatchApiComplaintsIdBody },
  TContext
> => {
  const mutationOptions = getPatchApiComplaintsIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Delete a complaint
 */
export const deleteApiComplaintsId = (id: string) => {
  return customInstance<null>({
    url: `/api/complaints/${id}`,
    method: "DELETE",
  });
};

export const getDeleteApiComplaintsIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiComplaintsId>>,
    TError,
    { id: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiComplaintsId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteApiComplaintsId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiComplaintsId>>,
    { id: string }
  > = (props) => {
    const { id } = props ?? {};

    return deleteApiComplaintsId(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiComplaintsIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiComplaintsId>>
>;

export type DeleteApiComplaintsIdMutationError = unknown;

/**
 * @summary Delete a complaint
 */
export const useDeleteApiComplaintsId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiComplaintsId>>,
      TError,
      { id: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiComplaintsId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationOptions = getDeleteApiComplaintsIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
