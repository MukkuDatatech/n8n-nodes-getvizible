import type { INodeProperties } from 'n8n-workflow';
import { brandField, brandPath } from '../shared/descriptions';
import { raiseApiError } from '../shared/response';

const resource = ['question'];

export const questionDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource } },
		options: [
			{
				name: 'Add',
				value: 'add',
				action: 'Add buyer questions',
				description: 'Add buyer questions to track. Needs a key that can make changes.',
				routing: {
					request: { method: 'POST', url: `${brandPath}/prompts` },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Get Brief',
				value: 'getBrief',
				action: 'Get an article brief for a question',
				description: 'Get material for an article brief about one tracked question',
				routing: {
					request: { method: 'GET', url: `${brandPath}/brief` },
					output: { postReceive: [raiseApiError] },
				},
			},
			{
				name: 'Pause or Resume',
				value: 'setPaused',
				action: 'Pause or resume a question',
				description: 'Stop or restart tracking a question. Needs a key that can make changes.',
				routing: {
					request: { method: 'PATCH', url: `${brandPath}/prompts` },
					output: { postReceive: [raiseApiError] },
				},
			},
		],
		default: 'add',
	},
	brandField({ resource, operation: ['add', 'getBrief', 'setPaused'] }),
	{
		displayName: 'Questions',
		name: 'questions',
		type: 'string',
		typeOptions: { multipleValues: true, multipleValueButtonText: 'Add Question' },
		default: [],
		required: true,
		placeholder: 'e.g. best crm for a small law firm',
		description: 'Questions your buyers ask AI assistants',
		displayOptions: { show: { resource, operation: ['add'] } },
		routing: { send: { type: 'body', property: 'prompts' } },
	},
	{
		displayName: 'Question',
		name: 'question',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'e.g. best crm for a small law firm',
		description: 'A question you already track, written exactly as in Get AI Vizible',
		displayOptions: { show: { resource, operation: ['getBrief'] } },
		routing: { send: { type: 'query', property: 'prompt' } },
	},
	{
		displayName: 'Question',
		name: 'question',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'e.g. best crm for a small law firm',
		description: 'A question you already track, written exactly as in Get AI Vizible',
		displayOptions: { show: { resource, operation: ['setPaused'] } },
		routing: { send: { type: 'body', property: 'prompt' } },
	},
	{
		displayName: 'Paused',
		name: 'paused',
		type: 'boolean',
		default: true,
		description: 'Whether to pause the question. Turn off to resume tracking.',
		displayOptions: { show: { resource, operation: ['setPaused'] } },
		routing: { send: { type: 'body', property: 'paused' } },
	},
];
