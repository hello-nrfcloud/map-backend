export const ContainerRepositoryId = {
	OpenSSLLambda: 'openssl-lambda',
} as const
export type ContainerRepositoryId =
	(typeof ContainerRepositoryId)[keyof typeof ContainerRepositoryId]
