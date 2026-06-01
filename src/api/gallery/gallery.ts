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
  Gallery,
  GetApiGalleryParams,
  PostApiGalleryUploadBody,
  UploadToGalleryResponse,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Upload an image to the gallery
 */
export const postApiGalleryUpload = (
  postApiGalleryUploadBody: PostApiGalleryUploadBody,
  signal?: AbortSignal,
) => {
  const formData = new FormData();
  if (postApiGalleryUploadBody.image !== undefined) {
    formData.append(`image`, postApiGalleryUploadBody.image);
  }

  return customInstance<UploadToGalleryResponse>({
    url: `/api/gallery/upload`,
    method: "POST",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
    signal,
  });
};

export const getPostApiGalleryUploadMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiGalleryUpload>>,
    TError,
    { data: PostApiGalleryUploadBody },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiGalleryUpload>>,
  TError,
  { data: PostApiGalleryUploadBody },
  TContext
> => {
  const mutationKey = ["postApiGalleryUpload"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiGalleryUpload>>,
    { data: PostApiGalleryUploadBody }
  > = (props) => {
    const { data } = props ?? {};

    return postApiGalleryUpload(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiGalleryUploadMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiGalleryUpload>>
>;
export type PostApiGalleryUploadMutationBody = PostApiGalleryUploadBody;
export type PostApiGalleryUploadMutationError = unknown;

/**
 * @summary Upload an image to the gallery
 */
export const usePostApiGalleryUpload = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiGalleryUpload>>,
      TError,
      { data: PostApiGalleryUploadBody },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiGalleryUpload>>,
  TError,
  { data: PostApiGalleryUploadBody },
  TContext
> => {
  const mutationOptions = getPostApiGalleryUploadMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Get gallery images
 */
export const getApiGallery = (
  params?: GetApiGalleryParams,
  signal?: AbortSignal,
) => {
  return customInstance<Gallery[]>({
    url: `/api/gallery`,
    method: "GET",
    params,
    signal,
  });
};

export const getGetApiGalleryQueryKey = (params?: GetApiGalleryParams) => {
  return [`/api/gallery`, ...(params ? [params] : [])] as const;
};

export const getGetApiGalleryQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(
  params?: GetApiGalleryParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiGalleryQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiGallery>>> = ({
    signal,
  }) => getApiGallery(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiGallery>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiGalleryQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiGallery>>
>;
export type GetApiGalleryQueryError = unknown;

export function useGetApiGallery<
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(
  params: undefined | GetApiGalleryParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiGallery>>,
          TError,
          Awaited<ReturnType<typeof getApiGallery>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiGallery<
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(
  params?: GetApiGalleryParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiGallery>>,
          TError,
          Awaited<ReturnType<typeof getApiGallery>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiGallery<
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(
  params?: GetApiGalleryParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
/**
 * @summary Get gallery images
 */

export function useGetApiGallery<
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(
  params?: GetApiGalleryParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiGalleryQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}

/**
 * @summary Delete a gallery image
 */
export const deleteApiGalleryId = (id: string) => {
  return customInstance<null>({ url: `/api/gallery/${id}`, method: "DELETE" });
};

export const getDeleteApiGalleryIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiGalleryId>>,
    TError,
    { id: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiGalleryId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteApiGalleryId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiGalleryId>>,
    { id: string }
  > = (props) => {
    const { id } = props ?? {};

    return deleteApiGalleryId(id);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiGalleryIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiGalleryId>>
>;

export type DeleteApiGalleryIdMutationError = unknown;

/**
 * @summary Delete a gallery image
 */
export const useDeleteApiGalleryId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiGalleryId>>,
      TError,
      { id: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiGalleryId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationOptions = getDeleteApiGalleryIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
