import type { BaseLayerVersion } from '@bifravst/aws-cdk-lambda-helpers/cdk'
import { LambdaLogGroup } from '@bifravst/aws-cdk-lambda-helpers/cdk'
import { Duration, aws_lambda as Lambda } from 'aws-cdk-lib'
import { Construct } from 'constructs'
import type { BackendLambdas } from '../../packBackendLambdas.ts'

/**
 * API health check
 */
export class ApiHealthCheck extends Construct {
	public readonly fn: Lambda.IFunction
	constructor(
		parent: Construct,
		{
			baseLayer,
			lambdaSources,
		}: {
			baseLayer: BaseLayerVersion
			lambdaSources: Pick<BackendLambdas, 'apiHealthCheck'>
		},
	) {
		super(parent, 'api-health-check')

		this.fn = new Lambda.Function(this, 'fn', {
			handler: lambdaSources.apiHealthCheck.handler,
			architecture: Lambda.Architecture.ARM_64,
			runtime: Lambda.Runtime.NODEJS_26_X,
			timeout: Duration.seconds(1),
			memorySize: 1792,
			code: Lambda.Code.fromAsset(lambdaSources.apiHealthCheck.zipFilePath),
			description: 'Simple health-check resource.',
			layers: [baseLayer.layerVersion],
			environment: {
				VERSION: this.node.getContext('version'),
			},
			...new LambdaLogGroup(this, 'fnLogs'),
		})
	}
}
