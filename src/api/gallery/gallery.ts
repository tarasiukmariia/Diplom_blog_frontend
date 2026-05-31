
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
  PostApiGalleryUploadBody,
  UploadToGalleryResponse,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";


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

export const getApiGallery = (signal?: AbortSignal) => {
  return customInstance<Gallery[]>({
    url: `/api/gallery`,
    method: "GET",
    signal,
  });
};

export const getGetApiGalleryQueryKey = () => {
  return [`/api/gallery`] as const;
};

export const getGetApiGalleryQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiGallery>>,
  TError = unknown,
>(options?: {
  query?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
  >;
}) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiGalleryQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiGallery>>> = ({
    signal,
  }) => getApiGallery(signal);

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
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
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
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiGallery>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiGalleryQueryOptions(options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}
