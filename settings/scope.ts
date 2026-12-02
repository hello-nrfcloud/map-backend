export const Scopes = {
	STACK: 'stack',
	HELLO: 'hello',
} as const
export type Scopes = (typeof Scopes)[keyof typeof Scopes]

export type ScopeContext = {
	scope: string
	context: string
}

export const ScopeContexts = {
	STACK_JWT: {
		scope: Scopes.STACK,
		context: 'jwt',
	} as ScopeContext,
	HELLO_BACKEND: {
		scope: Scopes.HELLO,
		context: 'backend',
	} as ScopeContext,
} as const
