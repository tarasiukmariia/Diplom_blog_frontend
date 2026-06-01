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

import type {
  PostApiImagesUpload200,
  PostApiImagesUploadBody,
} from "../blogAPI.schemas";

import { customInstance } from ".././custom-instance";

/**
 * @summary Upload an image
 */
export const postApiImagesUpload = (
  postApiImagesUploadBody: PostApiImagesUploadBody,
  signal?: AbortSignal,
) => {
  const formData = new FormData();
  if (postApiImagesUploadBody.image !== undefined) {
    formData.append(`image`, postApiImagesUploadBody.image);
  }

  return customInstance<PostApiImagesUpload200>({
    url: `/api/images/upload`,
    method: "POST",
    headers: { "Content-Type": "multipart/form-data" },
    data: formData,
    signal,
  });
};

export const getPostApiImagesUploadMutationOptions = <
  TError = null | null,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof postApiImagesUpload>>,
    TError,
    { data: PostApiImagesUploadBody },
    TContext
  >;
}): UseMutationOptions<
  Awaited<ReturnType<typeof postApiImagesUpload>>,
  TError,
  { data: PostApiImagesUploadBody },
  TContext
> => {
  const mutationKey = ["postApiImagesUpload"];
  const { mutation: mutationOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey } };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof postApiImagesUpload>>,
    { data: PostApiImagesUploadBody }
  > = (props) => {
    const { data } = props ?? {};

    return postApiImagesUpload(data);
  };

  return { mutationFn, ...mutationOptions };
};

export type PostApiImagesUploadMutationResult = NonNullable<
  Awaited<ReturnType<typeof postApiImagesUpload>>
>;
export type PostApiImagesUploadMutationBody = PostApiImagesUploadBody;
export type PostApiImagesUploadMutationError = null | null;

/**
 * @summary Upload an image
 */
export const usePostApiImagesUpload = <
  TError = null | null,
  TContext = unknown,
>(
  options?: {
    mutation?: UseMutationOptions<
      Awaited<ReturnType<typeof postApiImagesUpload>>,
      TError,
      { data: PostApiImagesUploadBody },
      TContext
    >;
  },
  queryClient?: QueryClient,
): UseMutationResult<
  Awaited<ReturnType<typeof postApiImagesUpload>>,
  TError,
  { data: PostApiImagesUploadBody },
  TContext
> => {
  const mutationOptions = getPostApiImagesUploadMutationOptions(options);

  return useMutation(mutationOptions, queryClient);
};
