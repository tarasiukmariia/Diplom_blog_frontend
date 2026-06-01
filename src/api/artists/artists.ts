import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
  DataTag,
} from "@tanstack/react-query";
import type { User, UpdateArtistProfileRequest } from "../blogAPI.schemas";
import { customInstance } from "../custom-instance";

export const getApiArtists = (signal?: AbortSignal) =>
  customInstance<User[]>({ url: `/api/artists`, method: "GET", signal });

export const getGetApiArtistsQueryKey = () => [`/api/artists`] as const;

export const getGetApiArtistsQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiArtists>>,
  TError = unknown,
>(options?: {
  query?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof getApiArtists>>, TError, TData>
  >;
}) => {
  const { query: queryOptions } = options ?? {};
  const queryKey = queryOptions?.queryKey ?? getGetApiArtistsQueryKey();
  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiArtists>>> = ({
    signal,
  }) => getApiArtists(signal);
  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiArtists>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export function useGetApiArtists<
  TData = Awaited<ReturnType<typeof getApiArtists>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiArtists>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiArtistsQueryOptions(options);
  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };
  query.queryKey = queryOptions.queryKey;
  return query;
}

export const getApiArtistById = (id: string, signal?: AbortSignal) =>
  customInstance<User>({ url: `/api/artists/${id}`, method: "GET", signal });

export const getGetApiArtistByIdQueryKey = (id: string) =>
  [`/api/artists/${id}`] as const;

export const getGetApiArtistByIdQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiArtistById>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiArtistById>>,
        TError,
        TData
      >
    >;
  },
) => {
  const { query: queryOptions } = options ?? {};
  const queryKey = queryOptions?.queryKey ?? getGetApiArtistByIdQueryKey(id);
  const queryFn: QueryFunction<
    Awaited<ReturnType<typeof getApiArtistById>>
  > = ({ signal }) => getApiArtistById(id, signal);
  return {
    queryKey,
    queryFn,
    enabled: !!id,
    ...queryOptions,
  } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiArtistById>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export function useGetApiArtistById<
  TData = Awaited<ReturnType<typeof getApiArtistById>>,
  TError = unknown,
>(
  id: string,
  options?: {
    query?: Partial<
      UseQueryOptions<
        Awaited<ReturnType<typeof getApiArtistById>>,
        TError,
        TData
      >
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiArtistByIdQueryOptions(id, options);
  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };
  query.queryKey = queryOptions.queryKey;
  return query;
}

export const putApiArtistsMe = (
  data: UpdateArtistProfileRequest & { avatarFile?: File },
) => {
  const formData = new FormData();
  if (data.bio !== undefined) formData.append("bio", data.bio);
  if (data.specializations) {
    data.specializations.forEach((s) => formData.append("specializations", s));
  }
  if (data.socialLinks?.instagram)
    formData.append("socialLinks[instagram]", data.socialLinks.instagram);
  if (data.socialLinks?.facebook)
    formData.append("socialLinks[facebook]", data.socialLinks.facebook);
  if (data.socialLinks?.tiktok)
    formData.append("socialLinks[tiktok]", data.socialLinks.tiktok);
  if (data.avatarFile) formData.append("avatar", data.avatarFile);
  return customInstance<User>({
    url: `/api/artists/me`,
    method: "PUT",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
  });
};

export const getPutApiArtistsMeMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof putApiArtistsMe>>,
    TError,
    { data: UpdateArtistProfileRequest & { avatarFile?: File } },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof putApiArtistsMe>>,
  TError,
  { data: UpdateArtistProfileRequest & { avatarFile?: File } },
  TContext
> => {
  const mutationKey = ["putApiArtistsMe"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof putApiArtistsMe>>,
    { data: UpdateArtistProfileRequest & { avatarFile?: File } }
  > = (props) => putApiArtistsMe(props.data);

  return { mutationFn, ...mutationOptions };
};

export const usePutApiArtistsMe = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof putApiArtistsMe>>,
      TError,
      { data: UpdateArtistProfileRequest & { avatarFile?: File } },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof putApiArtistsMe>>,
  TError,
  { data: UpdateArtistProfileRequest & { avatarFile?: File } },
  TContext
> => {
  const mutationOptions = getPutApiArtistsMeMutationOptions(options);
  return useMutation(mutationOptions, queryClient);
};
