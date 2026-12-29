import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GetVizibleApi implements ICredentialType {
	name = 'getVizibleApi';

	displayName = 'Get AI Vizible API';

	icon: Icon = { light: 'file:../icons/getvizible.svg', dark: 'file:../icons/getvizible.dark.svg' };

	documentationUrl = 'https://getvizible.online/api-docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'gav_key_...',
			description:
				'Create one in Get AI Vizible under Account > API keys. Adding questions or updating tasks needs a key that can make changes.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials?.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://getvizible.online/api/v1',
			url: '/brands',
			method: 'GET',
		},
	};
}
