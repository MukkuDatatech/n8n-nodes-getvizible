import type { INodeProperties } from 'n8n-workflow';
import { brandField, brandPath, periodField } from '../shared/descriptions';
import { raiseApiError, splitList } from '../shared/response';

const resource = ['brand'];

export const brandDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource } },
		options: [
			{
				name: 'Get AI Crawler Visits',
				value: 'getCrawlers',
				action: 'Get AI crawler visits to a brand website',
				description: 'Get AI crawler visits to the brand website',
				routing: {
					request: { method: 'GET', url: `${brandPath}/crawlers` },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Get Competitors',
				value: 'getCompetitors',
				action: 'Get competitors of a brand',
				description: 'Get the brand ranking and where competitors gained',
				routing: {
					request: { method: 'GET', url: `${brandPath}/competitors` },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many brands',
				description: 'Get your brands with their latest AI visibility and trend',
				routing: {
					request: { method: 'GET', url: '/brands' },
					output: { postReceive: [raiseApiError, splitList('brands')] },
				},
			},
			{
				name: 'Get Report',
				value: 'getReport',
				action: 'Get a report on every brand',
				description: 'Get every brand at once, with its 30-day change',
				routing: {
					request: { method: 'GET', url: '/report' },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Get Review',
				value: 'getReview',
				action: 'Get a review of a brand',
				description:
					'Get visibility, position, citations, sentiment and share of voice, now and at the start of the period',
				routing: {
					request: { method: 'GET', url: `${brandPath}/review` },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Get Source Gaps',
				value: 'getSources',
				action: 'Get source gaps of a brand',
				description: 'Get websites that AI engines cite where the brand is missing',
				routing: {
					request: { method: 'GET', url: `${brandPath}/sources` },
					output: { postReceive: [raiseApiError] },
				},
			},
		],
		default: 'getAll',
	},
	brandField({ resource, operation: ['getReview', 'getCompetitors', 'getSources', 'getCrawlers'] }),
	periodField({ resource, operation: ['getReview', 'getCompetitors', 'getCrawlers'] }),
];
