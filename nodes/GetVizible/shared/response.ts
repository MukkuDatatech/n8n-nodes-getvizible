import type {
	IDataObject,
	IExecuteSingleFunctions,
	IN8nHttpFullResponse,
	INodeExecutionData,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

/** Returns the list in an API response, whether it is the whole body or sits under `key`. */
export function findList(body: unknown, key: string): IDataObject[] | undefined {
	if (Array.isArray(body)) return body as IDataObject[];
	const nested = (body as IDataObject | null | undefined)?.[key];
	return Array.isArray(nested) ? (nested as IDataObject[]) : undefined;
}

/** Outputs one n8n item per list entry. Any other response is passed on unchanged. */
export function splitList(key: string) {
	return async function (
		this: IExecuteSingleFunctions,
		items: INodeExecutionData[],
		response: IN8nHttpFullResponse,
	): Promise<INodeExecutionData[]> {
		const list = findList(response.body, key);
		return list ? list.map((json) => ({ json })) : items;
	};
}

/** Shows the API's own explanation, e.g. that the key is read-only, instead of a generic message. */
export async function raiseApiError(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) return items;

	const reason = (response.body as IDataObject | null | undefined)?.error;
	throw new NodeApiError(this.getNode(), { statusCode: response.statusCode } as JsonObject, {
		message:
			typeof reason === 'string' && reason
				? reason
				: `Get AI Vizible returned an error (${response.statusCode})`,
		httpCode: String(response.statusCode),
	});
}
