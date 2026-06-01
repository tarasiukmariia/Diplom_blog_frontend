/**
 *
 */
/**
 * User's role
 */
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const UserRole = {
  admin: "admin",
  writer: "writer",
  reader: "reader",
} as const;

/**
 * Public social links
 */
export type UserSocialLinks = {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
};

export interface User {
  /** User ID */
  id?: string;
  /** User's username */
  username?: string;
  /** User's email */
  email?: string;
  /** User's role */
  role?: UserRole;
  /** User profile bio */
  bio?: string;
  /** User avatar URL */
  avatar?: string;
  /** Artist specializations */
  specializations?: string[];
  /** Public social links */
  socialLinks?: UserSocialLinks;
}

/**
 * Moderation status of the post
 */
export type PostStatus = (typeof PostStatus)[keyof typeof PostStatus];

export const PostStatus = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
} as const;

export interface Post {
  /** Post ID */
  id?: string;
  /** Unique slug for the post */
  slug?: string;
  /** Post title */
  title?: string;
  /** Short summary of the post */
  excerpt?: string;
  /** Date the post was created */
  date?: string;
  /** URL of the post's image */
  imageUrl?: string;
  /** Full content of the post */
  content?: string;
  /** Moderation status of the post */
  status?: PostStatus;
  /** List of comments associated with the post */
  comments?: Comment[];
  /** Details of the user who authored the post */
  author?: User;
}

/**
 * ID of the user who authored the comment
 */
export type CommentAuthor = {
  /** User ID */
  id?: string;
  /** Username of the author */
  username?: string;
  /** Avatar URL of the author */
  avatar?: string;
};

export interface Comment {
  /** Comment ID */
  id?: string;
  /** Comment content */
  content?: string;
  /** ID of the user who authored the comment */
  author?: CommentAuthor;
  /** ID of the post the comment is associated with */
  post?: string;
  /** Timestamp when the comment was created */
  createdAt?: string;
  /** Timestamp when the comment was last updated */
  updatedAt?: string;
}

/**
 * Gallery image author
 */
export type GalleryAuthor = {
  /** Author user ID */
  id?: string;
  /** Author username */
  username?: string;
};

export interface Gallery {
  /** Gallery item ID */
  id?: string;
  /** URL of the image */
  url?: string;
  /** Optional image caption */
  caption?: string;
  /** Gallery image author */
  author?: GalleryAuthor;
  /** Timestamp when the gallery item was created */
  createdAt?: string;
  /** Timestamp when the gallery item was last updated */
  updatedAt?: string;
}

/**
 * The role for the new user
 */
export type RegisterRequestRole =
  (typeof RegisterRequestRole)[keyof typeof RegisterRequestRole];

export const RegisterRequestRole = {
  writer: "writer",
  reader: "reader",
} as const;

export interface RegisterRequest {
  /** The username for the new user */
  username: string;
  /** The email for the new user */
  email: string;
  /** The password for the new user */
  password: string;
  /** The role for the new user */
  role: RegisterRequestRole;
}

export type UpdateArtistProfileRequestSocialLinks = {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
};

export interface UpdateArtistProfileRequest {
  bio?: string;
  avatar?: string;
  specializations?: string[];
  socialLinks?: UpdateArtistProfileRequestSocialLinks;
}

export type BookingArtist = string | User;

export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];

export const BookingStatus = {
  pending: "pending",
  confirmed: "confirmed",
  rejected: "rejected",
} as const;

export interface Booking {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  artist?: BookingArtist;
  status?: BookingStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateBookingRequest {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  artistId: string;
}

export type SubscriptionReader = string | User;

export type SubscriptionArtist = string | User;

export interface Subscription {
  id?: string;
  reader?: SubscriptionReader;
  artist?: SubscriptionArtist;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubscriptionStatusResponse {
  subscribed?: boolean;
  subscription?: Subscription;
}

export interface LoginRequest {
  /** The email of the user */
  email: string;
  /** The password of the user */
  password: string;
}

/**
 * Role of the authenticated user
 */
export type LoginResponseRole =
  (typeof LoginResponseRole)[keyof typeof LoginResponseRole];

export const LoginResponseRole = {
  admin: "admin",
  writer: "writer",
  reader: "reader",
} as const;

export interface LoginResponse {
  /** JWT token for authentication */
  token?: string;
  /** Role of the authenticated user */
  role?: LoginResponseRole;
}

export interface CreateCommentRequest {
  /** The content of the comment */
  content: string;
  /** The ID of the post the comment is associated with */
  postId: string;
}

export interface CreatePostRequest {
  /** Unique slug for the post */
  slug: string;
  /** The title of the post */
  title: string;
  /** The full content of the post */
  content: string;
  /** A short summary of the post */
  excerpt: string;
  /** Image file for the post */
  image: Blob;
}

export interface UpdatePostRequest {
  /** The title of the post */
  title?: string;
  /** The full content of the post */
  content?: string;
  /** A short summary of the post */
  excerpt?: string;
  /** Image file for the post */
  image?: Blob;
}

export interface UploadToGalleryResponse {
  /** Confirmation message for the upload */
  message?: string;
  /** Details of the uploaded gallery image */
  galleryImage?: Gallery;
}

/**
 * Type of the complaint
 */
export type ComplaintType = (typeof ComplaintType)[keyof typeof ComplaintType];

export const ComplaintType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;

/**
 * Status of the complaint
 */
export type ComplaintStatus =
  (typeof ComplaintStatus)[keyof typeof ComplaintStatus];

export const ComplaintStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export interface Complaint {
  /** Complaint ID */
  id?: string;
  /** ID of the post the complaint is associated with */
  post?: string;
  /** Type of the complaint */
  type?: ComplaintType;
  /** Optional description of the complaint */
  description?: string;
  /** Status of the complaint */
  status?: ComplaintStatus;
  /** Timestamp when the complaint was created */
  createdAt?: string;
  /** Timestamp when the complaint was last updated */
  updatedAt?: string;
}

/**
 * Details of the post the complaint is associated with
 */
export type GetComplaintsResponseComplaintsItemPost = {
  /** Post ID */
  id?: string;
  /** Post title */
  title?: string;
  /** Post slug */
  slug?: string;
};

/**
 * Type of the complaint
 */
export type GetComplaintsResponseComplaintsItemType =
  (typeof GetComplaintsResponseComplaintsItemType)[keyof typeof GetComplaintsResponseComplaintsItemType];

export const GetComplaintsResponseComplaintsItemType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;

/**
 * Status of the complaint
 */
export type GetComplaintsResponseComplaintsItemStatus =
  (typeof GetComplaintsResponseComplaintsItemStatus)[keyof typeof GetComplaintsResponseComplaintsItemStatus];

export const GetComplaintsResponseComplaintsItemStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export type GetComplaintsResponseComplaintsItem = {
  /** Complaint ID */
  id?: string;
  /** Details of the post the complaint is associated with */
  post?: GetComplaintsResponseComplaintsItemPost;
  /** Type of the complaint */
  type?: GetComplaintsResponseComplaintsItemType;
  /** Optional description of the complaint */
  description?: string;
  /** Status of the complaint */
  status?: GetComplaintsResponseComplaintsItemStatus;
  /** Timestamp when the complaint was created */
  createdAt?: string;
  /** Timestamp when the complaint was last updated */
  updatedAt?: string;
};

export interface GetComplaintsResponse {
  complaints?: GetComplaintsResponseComplaintsItem[];
  /** Total number of complaints */
  total?: number;
}

export type PostApiAuthRefresh200 = {
  /** New access token */
  accessToken?: string;
};

/**
 * Type of the complaint
 */
export type PostApiComplaintsBodyType =
  (typeof PostApiComplaintsBodyType)[keyof typeof PostApiComplaintsBodyType];

export const PostApiComplaintsBodyType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;

export type PostApiComplaintsBody = {
  /** ID of the post the complaint is associated with */
  post: string;
  /** Type of the complaint */
  type: PostApiComplaintsBodyType;
  /** Optional description of the complaint */
  description?: string;
};

export type GetApiComplaintsParams = {
  /**
   * Filter complaints by status
   */
  status?: GetApiComplaintsStatus;
  /**
   * Filter complaints by the slug of the associated post
   */
  postSlug?: string;
  /**
   * Page number for pagination
   * @minimum 1
   */
  page?: number;
  /**
   * Number of complaints per page
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
};

export type GetApiComplaintsStatus =
  (typeof GetApiComplaintsStatus)[keyof typeof GetApiComplaintsStatus];

export const GetApiComplaintsStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

/**
 * New status of the complaint
 */
export type PatchApiComplaintsIdBodyStatus =
  (typeof PatchApiComplaintsIdBodyStatus)[keyof typeof PatchApiComplaintsIdBodyStatus];

export const PatchApiComplaintsIdBodyStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export type PatchApiComplaintsIdBody = {
  /** New status of the complaint */
  status?: PatchApiComplaintsIdBodyStatus;
};

export type PostApiGalleryUploadBody = {
  image?: Blob;
};

export type GetApiGalleryParams = {
  /**
   * Filter images by author ID
   */
  author?: string;
};

export type PostApiImagesUploadBody = {
  /** The image file to upload */
  image?: Blob;
};

export type PostApiImagesUpload200 = {
  /** URL of the uploaded image */
  imageUrl?: string;
};

export type GetApiPostsParams = {
  /**
   * Search term to filter posts by title or content
   */
  search?: string;
  /**
   * Filter posts by exact author ID
   */
  authorId?: string;
  /**
   * Filter posts by comma-separated exact author IDs
   */
  authorIds?: string;
  /**
   * Sort order for posts
   */
  sort?: GetApiPostsSort;
  /**
   * Page number for pagination
   * @minimum 1
   */
  page?: number;
  /**
   * Number of posts per page
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
};

export type GetApiPostsSort =
  (typeof GetApiPostsSort)[keyof typeof GetApiPostsSort];

export const GetApiPostsSort = {
  "date-desc": "date-desc",
  "date-asc": "date-asc",
  "title-asc": "title-asc",
  "title-desc": "title-desc",
} as const;

export type GetApiPosts200 = {
  posts?: Post[];
  /** Total number of posts */
  total?: number;
};

export type GetApiPostsModerationParams = {
  status?: GetApiPostsModerationStatus;
  page?: number;
  limit?: number;
};

export type GetApiPostsModerationStatus =
  (typeof GetApiPostsModerationStatus)[keyof typeof GetApiPostsModerationStatus];

export const GetApiPostsModerationStatus = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
} as const;

export type GetApiPostsModeration200 = {
  posts?: Post[];
  total?: number;
};

export type PatchApiPostsSlugStatusBodyStatus =
  (typeof PatchApiPostsSlugStatusBodyStatus)[keyof typeof PatchApiPostsSlugStatusBodyStatus];

export const PatchApiPostsSlugStatusBodyStatus = {
  approved: "approved",
  rejected: "rejected",
} as const;

export type PatchApiPostsSlugStatusBody = {
  status: PatchApiPostsSlugStatusBodyStatus;
};

export type PutApiUserMeAvatarBody = {
  /** Avatar image file */
  avatar: Blob;
};
