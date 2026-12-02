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
	STACK_JWT: <ScopeContext>{
		scope: Scopes.STACK,
		context: 'jwt',
	},
	HELLO_BACKEND: <ScopeContext>{
		scope: Scopes.HELLO,
		context: 'backend',
	},
} as const
