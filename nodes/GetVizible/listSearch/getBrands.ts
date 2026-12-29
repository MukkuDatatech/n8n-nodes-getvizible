import type { ILoadOptionsFunctions, INodeListSearchResult } from 'n8n-workflow';
import { findList } from '../shared/response';

export async function getBrands(
	this: ILoadOptionsFunctions,
	filter?: string,
): Promise<INodeListSearchResult> {
	const body: unknown = await this.helpers.httpRequestWithAuthentication.call(
		this,
		'getVizibleApi',
		{ method: 'GET', url: 'https://getvizible.online/api/v1/brands', json: true },
	);

	const search = (filter ?? '').toLowerCase();
	const results = (findList(body, 'brands') ?? [])
		.filter((brand) => brand.id !== undefined && brand.id !== null)
		.map((brand) => ({ name: String(brand.brand ?? brand.id), value: String(brand.id) }))
		.filter((brand) => brand.name.toLowerCase().includes(search));

	return { results };
}
