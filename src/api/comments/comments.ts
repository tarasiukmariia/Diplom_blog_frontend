/**
 *
 */
import { useMutation } from "@tanstack/react-query";
import type {
  MutationFunction,
  QueryClient,
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";

import type { Comment, CreateCommentRequest } from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Create a new comment
 */
export const postApiComments = (
  createCommentRequest: CreateCommentRequest,
  signal?: AbortSignal,
) => {
  return customInstance<Comment[]>({
    url: `/api/comments`,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: createCommentRequest,
    signal,
  });
};

export const getPostApiCommentsMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiComments>>,
    TError,
    { data: CreateCommentRequest },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiComments>>,
  TError,
  { data: CreateCommentRequest },
  TContext
> => {
  const mutationKey = ["postApiComments"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiComments>>,
    { data: CreateCommentRequest }
  > = (props) => {
    const { data } = props ?? {};

    return postApiComments(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiCommentsMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiComments>>
>;
export type PostApiCommentsMutationBody = CreateCommentRequest;
export type PostApiCommentsMutationError = unknown;

/**
 * @summary Create a new comment
 */
export const usePostApiComments = <TError = unknown, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiComments>>,
      TError,
      { data: CreateCommentRequest },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiComments>>,
  TError,
  { data: CreateCommentRequest },
  TContext
> => {
  const mutationOptions = getPostApiCommentsMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
/**
 * @summary Delete a comment by ID
 */
export const deleteApiCommentsCommentId = (commentId: string) => {
  return customInstance<null>({
    url: `/api/comments/${commentId}`,
    method: "DELETE",
  });
};

export const getDeleteApiCommentsCommentIdMutationOptions = <
  TError = unknown,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteApiCommentsCommentId>>,
    TError,
    { commentId: string },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteApiCommentsCommentId>>,
  TError,
  { commentId: string },
  TContext
> => {
  const mutationKey = ["deleteApiCommentsCommentId"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteApiCommentsCommentId>>,
    { commentId: string }
  > = (props) => {
    const { commentId } = props ?? {};

    return deleteApiCommentsCommentId(commentId);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteApiCommentsCommentIdMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteApiCommentsCommentId>>
>;

export type DeleteApiCommentsCommentIdMutationError = unknown;

/**
 * @summary Delete a comment by ID
 */
export const useDeleteApiCommentsCommentId = <
  TError = unknown,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof deleteApiCommentsCommentId>>,
      TError,
      { commentId: string },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof deleteApiCommentsCommentId>>,
  TError,
  { commentId: string },
  TContext
> => {
  const mutationOptions = getDeleteApiCommentsCommentIdMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
