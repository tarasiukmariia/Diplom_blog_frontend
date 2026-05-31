

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const UserRole = {
  admin: "admin",
  writer: "writer",
  reader: "reader",
} as const;

export interface User {
  
  id?: string;
  
  username?: string;
  
  email?: string;
  
  role?: UserRole;
}

export interface Post {
  
  id?: string;
  
  slug?: string;
  
  title?: string;
  
  excerpt?: string;
  
  date?: string;
  
  imageUrl?: string;
  
  content?: string;
  
  comments?: Comment[];
  
  author?: User;
}


export type CommentAuthor = {
  
  id?: string;
  
  username?: string;
};

export interface Comment {
  
  id?: string;
  
  content?: string;
  
  author?: CommentAuthor;
  
  post?: string;
  
  createdAt?: string;
  
  updatedAt?: string;
}

export interface Gallery {
  
  id?: string;
  
  url?: string;
  
  createdAt?: string;
  
  updatedAt?: string;
}


export type RegisterRequestRole =
  (typeof RegisterRequestRole)[keyof typeof RegisterRequestRole];

export const RegisterRequestRole = {
  writer: "writer",
  reader: "reader",
} as const;

export interface RegisterRequest {
  
  username: string;
  
  email: string;
  
  password: string;
  
  role: RegisterRequestRole;
}

export interface LoginRequest {
  
  email: string;
  
  password: string;
}


export type LoginResponseRole =
  (typeof LoginResponseRole)[keyof typeof LoginResponseRole];

export const LoginResponseRole = {
  writer: "writer",
  reader: "reader",
} as const;

export interface LoginResponse {
  
  token?: string;
  
  role?: LoginResponseRole;
}

export interface CreateCommentRequest {
  
  content: string;
  
  postId: string;
}

export interface CreatePostRequest {
  
  slug: string;
  
  title: string;
  
  content: string;
  
  excerpt: string;
  
  image: Blob;
}

export interface UpdatePostRequest {
  
  title?: string;
  
  content?: string;
  
  excerpt?: string;
  
  image?: Blob;
}

export interface UploadToGalleryResponse {
  
  message?: string;
  
  galleryImage?: Gallery;
}


export type ComplaintType = (typeof ComplaintType)[keyof typeof ComplaintType];

export const ComplaintType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;


export type ComplaintStatus =
  (typeof ComplaintStatus)[keyof typeof ComplaintStatus];

export const ComplaintStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export interface Complaint {
  
  id?: string;
  
  post?: string;
  
  type?: ComplaintType;
  
  description?: string;
  
  status?: ComplaintStatus;
  
  createdAt?: string;
  
  updatedAt?: string;
}


export type GetComplaintsResponseComplaintsItemPost = {
  
  id?: string;
  
  title?: string;
  
  slug?: string;
};


export type GetComplaintsResponseComplaintsItemType =
  (typeof GetComplaintsResponseComplaintsItemType)[keyof typeof GetComplaintsResponseComplaintsItemType];

export const GetComplaintsResponseComplaintsItemType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;


export type GetComplaintsResponseComplaintsItemStatus =
  (typeof GetComplaintsResponseComplaintsItemStatus)[keyof typeof GetComplaintsResponseComplaintsItemStatus];

export const GetComplaintsResponseComplaintsItemStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export type GetComplaintsResponseComplaintsItem = {
  
  id?: string;
  
  post?: GetComplaintsResponseComplaintsItemPost;
  
  type?: GetComplaintsResponseComplaintsItemType;
  
  description?: string;
  
  status?: GetComplaintsResponseComplaintsItemStatus;
  
  createdAt?: string;
  
  updatedAt?: string;
};

export interface GetComplaintsResponse {
  complaints?: GetComplaintsResponseComplaintsItem[];
  
  total?: number;
}

export type PostApiAuthRefresh200 = {
  
  accessToken?: string;
};


export type PostApiComplaintsBodyType =
  (typeof PostApiComplaintsBodyType)[keyof typeof PostApiComplaintsBodyType];

export const PostApiComplaintsBodyType = {
  inappropriateContent: "inappropriateContent",
  spam: "spam",
  harassment: "harassment",
  other: "other",
} as const;

export type PostApiComplaintsBody = {
  
  post: string;
  
  type: PostApiComplaintsBodyType;
  
  description?: string;
};

export type GetApiComplaintsParams = {
  
  status?: GetApiComplaintsStatus;
  
  postSlug?: string;
  
  page?: number;
  
  limit?: number;
};

export type GetApiComplaintsStatus =
  (typeof GetApiComplaintsStatus)[keyof typeof GetApiComplaintsStatus];

export const GetApiComplaintsStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;


export type PatchApiComplaintsIdBodyStatus =
  (typeof PatchApiComplaintsIdBodyStatus)[keyof typeof PatchApiComplaintsIdBodyStatus];

export const PatchApiComplaintsIdBodyStatus = {
  pending: "pending",
  reviewed: "reviewed",
} as const;

export type PatchApiComplaintsIdBody = {
  
  status?: PatchApiComplaintsIdBodyStatus;
};

export type PostApiGalleryUploadBody = {
  image?: Blob;
};

export type PostApiImagesUploadBody = {
  
  image?: Blob;
};

export type PostApiImagesUpload200 = {
  
  imageUrl?: string;
};

export type GetApiPostsParams = {
  
  search?: string;
  
  author?: string;
  
  sort?: GetApiPostsSort;
  
  page?: number;
  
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
  
  total?: number;
};
