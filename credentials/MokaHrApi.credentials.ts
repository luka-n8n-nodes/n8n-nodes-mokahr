import { ICredentialType, INodeProperties } from 'n8n-workflow';

/**
 * Moka Hr 招聘 Open API 凭证。
 *
 * 只保存系统版本与 Api Key。请求时会对 Api Key 做 Base64 编码，
 * 以 `Authorization: Basic <base64(apiKey)>` 放入请求头。
 */
export class MokaHrApi implements ICredentialType {
	name = 'mokaHrApi';
	displayName = 'Moka Hr API';
	documentationUrl = 'https://www.mokahr.com/docs/api/';
	icon = 'file:../nodes/MokaHr/icon.svg' as const;
	properties: INodeProperties[] = [
		{
			displayName: '系统版本',
			name: 'region',
			type: 'options',
			options: [
				{
					name: '中国版',
					value: 'china',
					description: 'https://api.mokahr.com',
				},
				{
					name: '国际版',
					value: 'international',
					description: 'https://hire-r1-api.mokahr.com',
				},
			],
			default: 'china',
			required: true,
			description: '按实际使用的 Moka 系统版本选择域名',
		},
		{
			displayName: 'Api Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			placeholder: '请输入 Moka Open API 的 Api Key',
			description:
				'Moka Open API 的原始 Api Key。请求时自动进行 Base64 编码，并通过 Authorization 请求头（Basic <base64(apiKey)>）发送',
		},
	];
}
