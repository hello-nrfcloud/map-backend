import type { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import type { SSMClient } from '@aws-sdk/client-ssm'
import { deleteDevice } from '@hello.nrfcloud.com/nrfcloud-api-helpers/api'
import { getProjectAPISettings } from '@hello.nrfcloud.com/nrfcloud-api-helpers/settings'
import chalk from 'chalk'
import { publicDevicesRepo } from '../../devices/publicDevicesRepo.ts'
import { NRF_CLOUD_ACCOUNT } from '../../settings/account.ts'
import type { CommandDefinition } from './CommandDefinition.ts'

export const removeDeviceCommand = ({
	ssm,
	stackName,
	db,
	publicDevicesTableName,
	idIndex,
}: {
	ssm: SSMClient
	stackName: string
	db: DynamoDBClient
	publicDevicesTableName: string
	idIndex: string
}): CommandDefinition => ({
	command: 'remove-device <id>',
	action: async (deviceId) => {
		console.debug(chalk.yellow('Device ID:'), chalk.blue(deviceId))
		const publicDevice = publicDevicesRepo({
			db,
			TableName: publicDevicesTableName,
			idIndex,
		})
		const maybePublished = await publicDevice.remove(deviceId)
		if ('error' in maybePublished) {
			console.error(maybePublished.error)
			throw new Error(`Failed to remove device.`)
		}

		const {
			apiEndpoint,
			organizationAuthToken,
			organizationSlug,
			projectSlug,
		} = await getProjectAPISettings({
			ssm,
			stackName,
			account: NRF_CLOUD_ACCOUNT,
		})()

		const res = await deleteDevice({
			endpoint: apiEndpoint,
			organizationAuthToken,
			organizationSlug,
			projectSlug,
		})(deviceId)
		if ('error' in res) {
			console.error(res.error)
			throw new Error(`Failed to remove device from nRF Cloud.`)
		}
	},
	help: 'Removes a device',
})
