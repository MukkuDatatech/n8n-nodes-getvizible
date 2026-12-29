import type { INodeProperties } from 'n8n-workflow';

type Show = { resource: string[]; operation: string[] };

export const brandPath = '=/brands/{{ toPathSegment($parameter["brand"]) }}';

export const brandField = (show: Show): INodeProperties => ({
	displayName: 'Brand',
	name: 'brand',
	type: 'resourceLocator',
	default: { mode: 'list', value: '' },
	required: true,
	description: 'The brand to work with',
	displayOptions: { show },
	modes: [
		{
			displayName: 'From List',
			name: 'list',
			type: 'list',
			placeholder: 'Select a brand...',
			typeOptions: { searchListMethod: 'getBrands', searchable: true },
		},
		{
			displayName: 'By ID',
			name: 'id',
			type: 'string',
			placeholder: 'e.g. 123',
		},
	],
});

export const periodField = (show: Show): INodeProperties => ({
	displayName: 'Period',
	name: 'period',
	type: 'options',
	options: [
		{ name: 'Last 7 Days', value: '7d' },
		{ name: 'Last 30 Days', value: '30d' },
		{ name: 'Last 90 Days', value: '90d' },
	],
	default: '30d',
	description: 'How far back to look',
	displayOptions: { show },
	routing: { send: { type: 'query', property: 'period' } },
});
