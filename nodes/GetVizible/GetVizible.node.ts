import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { getBrands } from './listSearch/getBrands';
import { brandDescription } from './resources/brand';
import { questionDescription } from './resources/question';
import { taskDescription } from './resources/task';

export class GetVizible implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Get AI Vizible',
		name: 'getVizible',
		icon: {
			light: 'file:../../icons/getvizible.svg',
			dark: 'file:../../icons/getvizible.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Get AI visibility, citations, competitors and AI crawler data for your brands',
		defaults: { name: 'Get AI Vizible' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'getVizibleApi', required: true }],
		requestDefaults: {
			baseURL: 'https://getvizible.online/api/v1',
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
			// Errors are raised by raiseApiError, which keeps the API's own message
			ignoreHttpStatusErrors: true,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Brand', value: 'brand' },
					{ name: 'Buyer Question', value: 'question' },
					{ name: 'Task', value: 'task' },
				],
				default: 'brand',
			},
			...brandDescription,
			...questionDescription,
			...taskDescription,
		],
	};

	methods = { listSearch: { getBrands } };
}
