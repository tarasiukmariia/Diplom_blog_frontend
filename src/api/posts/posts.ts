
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
  CreatePostRequest,
  GetApiPosts200,
  GetApiPostsParams,
  Post,
  UpdatePostRequest,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";


export const postApiPosts = (
  createPostRequest: CreatePostRequest,
  signal?: AbortSignal,
) => {
  const formData = new FormData();
  formData.append(`slug`, createPostRequest.slug);
  formData.append(`title`, createPostRequest.title);
  formData.append(`content`, createPostRequest.content);
  formData.append(`excerpt`, createPostRequest.excerpt);
  formData.append(`image`, createPostRequest.image);

  return customInstance<Post>({
    url: `/api/posts`,
    method: "POST",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
    signal,
  });
};

export const getPostApiPostsMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiPosts>>,
    TError,
    { data: CreatePostRequest },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiPosts>>,
  TError,
  { data: CreatePostRequest },
  TContext
> => {
  const mutationKey = ["postApiPosts"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiPosts>>,
    { data: CreatePostRequest }
  > = (props) => {
    const { data } = props ?? {};

    return postApiPosts(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiPostsMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiPosts>>
>;
export type PostApiPostsMutationBody = CreatePostRequest;
export type PostApiPostsMutationError = unknown;


export const usePostApiPosts = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiPosts>>,
      TError,
      { data: CreatePostRequest },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiPosts>>,
  TError,
  { data: CreatePostRequest },
  TContext
> => {
  const mutationOptions = getPostApiPostsMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};

export const getApiPosts = (
  params?: GetApiPostsParams,
  signal?: AbortSignal,
) => {
  return customInstance<GetApiPosts200>({
    url: `/api/posts`,
    method: "GET",
    params,
    signal,
  });
};

export const getGetApiPostsQueryKey = (params?: GetApiPostsParams) => {
  return [`/api/posts`, ...(params ? [params] : [])] as const;
};

export const getGetApiPostsQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiPosts>>,
  TError = unknown,
>(
  params?: GetApiPostsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiPosts>>, TError, TData>
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiPostsQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiPosts>>> = ({
    signal,
  }) => getApiPosts(params, signal);

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiPosts>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiPostsQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiPosts>>
>;
export type GetApiPostsQueryError = unknown;

export function useGetApiPosts<
  TData = Awaited<ReturnType<typeof getApiPosts>>,
  TError = unknown,
>(
  params: undefined | GetApiPostsParams,
  options: {
    query: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiPosts>>, TError, TData>
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPosts>>,
          TError,
          Awaited<ReturnType<typeof getApiPosts>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPosts<
  TData = Awaited<ReturnType<typeof getApiPosts>>,
  TError = unknown,
>(
  params?: GetApiPostsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiPosts>>, TError, TData>
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPosts>>,
          TError,
          Awaited<ReturnType<typeof getApiPosts>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPosts<
  TData = Awaited<ReturnType<typeof getApiPosts>>,
  TError = unknown,
>(
  params?: GetApiPostsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiPosts>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};


export function useGetApiPosts<
  TData = Awaited<ReturnType<typeof getApiPosts>>,
  TError = unknown,
>(
  params?: GetApiPostsParams,
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiPosts>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiPostsQueryOptions(params, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}


export const getApiPostsSlug = (slug: string, signal?: AbortSignal) => {
  return customInstance<Post>({
    url: `/api/posts/${slug}`,
    method: "GET",
    signal,
  });
};

export const getGetApiPostsSlugQueryKey = (slug?: string) => {
  return [`/api/posts/${slug}`] as const;
};

export const getGetApiPostsSlugQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiPostsSlug>>,
  TError = unknown,
>(
  slug: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsSlug>>,
        TError,
        TData
      >
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getGetApiPostsSlugQueryKey(slug);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiPostsSlug>>> = ({
    signal,
  }) => getApiPostsSlug(slug, signal);

  return {
    queryKey,
    queryFn,
    enabled: !!slug,
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiPostsSlug>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiPostsSlugQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiPostsSlug>>
>;
export type GetApiPostsSlugQueryError = unknown;

export function useGetApiPostsSlug<
  TData = Awaited<ReturnType<typeof getApiPostsSlug>>,
  TError = unknown,
>(
  slug: string,
  options: {
    query: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsSlug>>,
        TError,
        TData
      >
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPostsSlug>>,
          TError,
          Awaited<ReturnType<typeof getApiPostsSlug>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPostsSlug<
  TData = Awaited<ReturnType<typeof getApiPostsSlug>>,
  TError = unknown,
>(
  slug: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsSlug>>,
        TError,
        TData
      >
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPostsSlug>>,
          TError,
          Awaited<ReturnType<typeof getApiPostsSlug>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPostsSlug<
  TData = Awaited<ReturnType<typeof getApiPostsSlug>>,
  TError = unknown,
>(
  slug: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsSlug>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};


export function useGetApiPostsSlug<
  TData = Awaited<ReturnType<typeof getApiPostsSlug>>,
  TError = unknown,
>(
  slug: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsSlug>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiPostsSlugQueryOptions(slug, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}


export const putApiPostsSlug = (
  slug: string,
  updatePostRequest: UpdatePostRequest,
) => {
  const formData = new FormData();
  if (updatePostRequest.title !== undefined) {
    formData.append(`title`, updatePostRequest.title);
  }
  if (updatePostRequest.content !== undefined) {
    formData.append(`content`, updatePostRequest.content);
  }
  if (updatePostRequest.excerpt !== undefined) {
    formData.append(`excerpt`, updatePostRequest.excerpt);
  }
  if (updatePostRequest.image !== undefined) {
    formData.append(`image`, updatePostRequest.image);
  }

  return customInstance<null>({
    url: `/api/posts/${slug}`,
    method: "PUT",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
  });
};

export const getPutApiPostsSlugMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof putApiPostsSlug>>,
    TError,
    { slug: string; data: UpdatePostRequest },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof putApiPostsSlug>>,
  TError,
  { slug: string; data: UpdatePostRequest },
  TContext
> => {
  const mutationKey = ["putApiPostsSlug"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof putApiPostsSlug>>,
    { slug: string; data: UpdatePostRequest }
  > = (props) => {
    const { slug, data } = props ?? {};

    return putApiPostsSlug(slug, data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PutApiPostsSlugMutationResult = NonNullable<
  Awaited<ReturnType<typeof putApiPostsSlug>>
>;
export type PutApiPostsSlugMutationBody = UpdatePostRequest;
export type PutApiPostsSlugMutationError = unknown;


export const usePutApiPostsSlug = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof putApiPostsSlug>>,
      TError,
      { slug: string; data: UpdatePostRequest },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof putApiPostsSlug>>,
  TError,
  { slug: string; data: UpdatePostRequest },
  TContext
> => {
  const mutationOptions = getPutApiPostsSlugMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};

export const deleteApiPostsSlug = (slug: string) => {
  return customInstance<null>({ url: `/api/posts/${slug}`, method: "DELETE" });
};

export const getDeleteApiPostsSlugMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiPostsSlug>>,
    TError,
    { slug: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiPostsSlug>>,
  TError,
  { slug: string },
  TContext
> => {
  const mutationKey = ["deleteApiPostsSlug"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiPostsSlug>>,
    { slug: string }
  > = (props) => {
    const { slug } = props ?? {};

    return deleteApiPostsSlug(slug);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiPostsSlugMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiPostsSlug>>
>;

export type DeleteApiPostsSlugMutationError = unknown;


export const useDeleteApiPostsSlug = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiPostsSlug>>,
      TError,
      { slug: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiPostsSlug>>,
  TError,
  { slug: string },
  TContext
> => {
  const mutationOptions = getDeleteApiPostsSlugMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};

export const getApiPostsIdRelated = (id: string, signal?: AbortSignal) => {
  return customInstance<Post[]>({
    url: `/api/posts/${id}/related`,
    method: "GET",
    signal,
  });
};

export const getGetApiPostsIdRelatedQueryKey = (id?: string) => {
  return [`/api/posts/${id}/related`] as const;
};

export const getGetApiPostsIdRelatedQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiPostsIdRelated>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsIdRelated>>,
        TError,
        TData
      >
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};

  const queryKey =
    queryOptions?.queryKey ?? getGetApiPostsIdRelatedQueryKey(id);

  const queryFn: QueryFunction<
    Awaited<ReturnType<typeof getApiPostsIdRelated>>
  > = ({ signal }) => getApiPostsIdRelated(id, signal);

  return {
    queryKey,
    queryFn,
    enabled: !!id,
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiPostsIdRelated>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export type GetApiPostsIdRelatedQueryResult = NonNullable<
  Awaited<ReturnType<typeof getApiPostsIdRelated>>
>;
export type GetApiPostsIdRelatedQueryError = unknown;

export function useGetApiPostsIdRelated<
  TData = Awaited<ReturnType<typeof getApiPostsIdRelated>>,
  TError = unknown,
>(
  id: string,
  options: {
    query: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsIdRelated>>,
        TError,
        TData
      >
    > &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPostsIdRelated>>,
          TError,
          Awaited<ReturnType<typeof getApiPostsIdRelated>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPostsIdRelated<
  TData = Awaited<ReturnType<typeof getApiPostsIdRelated>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsIdRelated>>,
        TError,
        TData
      >
    > &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiPostsIdRelated>>,
          TError,
          Awaited<ReturnType<typeof getApiPostsIdRelated>>
        >,
        "initialData"
      >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};
export function useGetApiPostsIdRelated<
  TData = Awaited<ReturnType<typeof getApiPostsIdRelated>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsIdRelated>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
};


export function useGetApiPostsIdRelated<
  TData = Awaited<ReturnType<typeof getApiPostsIdRelated>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiPostsIdRelated>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiPostsIdRelatedQueryOptions(id, options);

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & { queryKey: DataTag<QueryKey, TData, TError> };

  query.queryKey = queryOptions.queryKey;

  return query;
}
