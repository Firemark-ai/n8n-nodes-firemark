import type { INodeProperties } from 'n8n-workflow';
import {
	brandedOption,
	brandLocator,
	compareOption,
	groupOption,
	marketOption,
	periodOptions,
	runOption,
	splitIntoItems,
} from '../shared';

const show = { resource: ['source'] };

const channelsOption: INodeProperties = {
	displayName: 'Include Your Channels',
	name: 'channels',
	type: 'boolean',
	default: false,
	description:
		"Whether to add the answers citing the brand's own profiles, listings and posts, beside its website. Only for a brand whose channels are counted; for any other brand the result is as without it. The channels come in the whole document, so this outputs one item, as if Split Into Items were off.",
	routing: {
		send: { type: 'query', property: 'channels', value: '={{ $value ? "true" : undefined }}' },
	},
};

export const sourceDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many sources',
				description:
					'The sites AI answers cite in the latest published run, most cited first, each with how many of those answers name the brand and how many name a competitor',
				routing: {
					request: {
						method: 'GET',
						url: '={{ "/brands/" + encodeURIComponent($parameter.brand) + "/sources" }}',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								enabled:
									'={{ $parameter.splitIntoItems && !($parameter.options && $parameter.options.channels) }}',
								properties: { property: 'sites' },
							},
						],
					},
				},
			},
		],
		default: 'getAll',
	},
	brandLocator(['source']),
	splitIntoItems('source', 'site'),
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show },
		options: [
			brandedOption,
			channelsOption,
			compareOption,
			groupOption,
			marketOption,
			runOption,
			...periodOptions,
		],
	},
];
