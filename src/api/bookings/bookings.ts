import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  DataTag,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";
import type { Booking, CreateBookingRequest } from "../blogAPI.schemas";
import { customInstance } from "../custom-instance";

export const postApiBookings = (
  data: CreateBookingRequest,
  signal?: AbortSignal,
) =>
  customInstance<Booking>({
    url: `/api/bookings`,
    method: "POST",
    data,
    signal,
  });

export const getPostApiBookingsMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiBookings>>,
    TError,
    { data: CreateBookingRequest },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiBookings>>,
  TError,
  { data: CreateBookingRequest },
  TContext
> => {
  const mutationKey = ["postApiBookings"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiBookings>>,
    { data: CreateBookingRequest }
  > = (props) => postApiBookings(props.data);

  return { mutationFn, ...mutationOptions };
};

export const usePostApiBookings = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiBookings>>,
      TError,
      { data: CreateBookingRequest },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiBookings>>,
  TError,
  { data: CreateBookingRequest },
  TContext
> => {
  const mutationOptions = getPostApiBookingsMutationOptions(options);
  return useMutation(mutationOptions, queryClient);
};

export const getApiBookings = (signal?: AbortSignal) =>
  customInstance<Booking[]>({ url: `/api/bookings`, method: "GET", signal });

export const getGetApiBookingsQueryKey = () => [`/api/bookings`] as const;

export const getGetApiBookingsQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiBookings>>,
  TError = unknown,
>(options?: {
  query?: Partial<
    UseQueryOptions<Awaited<ReturnType<typeof getApiBookings>>, TError, TData>
  >;
}) => {
  const { query: queryOptions } = options ?? {};
  const queryKey = queryOptions?.queryKey ?? getGetApiBookingsQueryKey();
  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiBookings>>> = ({
    signal,
  }) => getApiBookings(signal);
  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiBookings>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, TData, TError> };
};

export function useGetApiBookings<
  TData = Awaited<ReturnType<typeof getApiBookings>>,
  TError = unknown,
>(
  options?: {
    query?: Partial<
      UseQueryOptions<Awaited<ReturnType<typeof getApiBookings>>, TError, TData>
    >;
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, TData, TError>;
} {
  const queryOptions = getGetApiBookingsQueryOptions(options);
  const query = useQuery(queryOptions, queryClient) as UseQueryResult<
    TData,
    TError
  > & {
    queryKey: DataTag<QueryKey, TData, TError>;
  };
  query.queryKey = queryOptions.queryKey;
  return query;
}

export const patchApiBookingsId = (
  id: string,
  data: { status: "pending" | "confirmed" | "rejected" },
) =>
  customInstance<Booking>({
    url: `/api/bookings/${id}`,
    method: "PATCH",
    data,
  });

export const getPatchApiBookingsIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof patchApiBookingsId>>,
    TError,
    { id: string; data: { status: "pending" | "confirmed" | "rejected" } },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof patchApiBookingsId>>,
  TError,
  { id: string; data: { status: "pending" | "confirmed" | "rejected" } },
  TContext
> => {
  const mutationKey = ["patchApiBookingsId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof patchApiBookingsId>>,
    { id: string; data: { status: "pending" | "confirmed" | "rejected" } }
  > = (props) => patchApiBookingsId(props.id, props.data);

  return { mutationFn, ...mutationOptions };
};

export const usePatchApiBookingsId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof patchApiBookingsId>>,
      TError,
      { id: string; data: { status: "pending" | "confirmed" | "rejected" } },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof patchApiBookingsId>>,
  TError,
  { id: string; data: { status: "pending" | "confirmed" | "rejected" } },
  TContext
> => {
  const mutationOptions = getPatchApiBookingsIdMutationOptions(options);
  return useMutation(mutationOptions, queryClient);
};

export const deleteApiBookingsId = (id: string) =>
  customInstance<void>({ url: `/api/bookings/${id}`, method: "DELETE" });

export const getDeleteApiBookingsIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiBookingsId>>,
    TError,
    { id: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiBookingsId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteApiBookingsId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiBookingsId>>,
    { id: string }
  > = (props) => deleteApiBookingsId(props.id);

  return { mutationFn, ...mutationOptions };
};

export const useDeleteApiBookingsId = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiBookingsId>>,
      TError,
      { id: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiBookingsId>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationOptions = getDeleteApiBookingsIdMutationOptions(options);
  return useMutation(mutationOptions, queryClient);
};
