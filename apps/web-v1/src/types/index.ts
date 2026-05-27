export type SessionType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  expiresAt: Date;
  token: string;
  ipAddress?: string | null | undefined;
  userAgent?: string | null | undefined;
};

export type LoggedInUserType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
};

export type AuthErrorType = {
  code?: string | undefined;
  message?: string | undefined;
  status: number;
  statusText: string;
} | null;

export type ProjectDataType = {
  id: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  projectName: string;
  gitRepoURL: string;
  subdomain: string;
  customDomain: string;
  deployments: DeploymentType[];
  isBookmarked: boolean;
};

export type DeploymentStatusType = "QUEUE" | "PROGRESS" | "READY" | "FAIL";

export type DeploymentType = {
  id: string;
  deploymentStatus: DeploymentStatusType;
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type LatestDeploymentStatusType = {
  id: string;
  deploymentStatus: DeploymentStatusType;
  createdAt: Date;
};
