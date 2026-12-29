import type { INodeProperties } from 'n8n-workflow';
import { brandField, brandPath } from '../shared/descriptions';
import { raiseApiError, splitList } from '../shared/response';

const resource = ['task'];

export const taskDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many tasks',
				description: 'Get open Action Center tasks, most important first',
				routing: {
					request: { method: 'GET', url: `${brandPath}/actions` },
					output: { postReceive: [raiseApiError, splitList('tasks')] },
				},
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a task',
				description: 'Mark a task done, or reopen it. Needs a key that can make changes.',
				routing: {
					request: { method: 'PATCH', url: `${brandPath}/actions` },
					output: { postReceive: [raiseApiError] },
				},
			},
		],
		default: 'getAll',
	},
	brandField({ resource, operation: ['getAll', 'update'] }),
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		default: '',
		required: true,
		description: 'ID of the task, from the Get Many operation',
		displayOptions: { show: { resource, operation: ['update'] } },
		routing: { send: { type: 'body', property: 'action_id' } },
	},
	{
		displayName: 'Done',
		name: 'done',
		type: 'boolean',
		default: true,
		description: 'Whether the task is done. Turn off to reopen it.',
		displayOptions: { show: { resource, operation: ['update'] } },
		routing: { send: { type: 'body', property: 'done' } },
	},
];
