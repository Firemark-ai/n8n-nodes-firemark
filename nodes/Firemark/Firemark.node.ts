import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { getGroups, searchBrands, searchRuns } from './methods';
import { BASE_URL } from './shared';
import { answerDescription } from './resources/answer';
import { brandDescription } from './resources/brand';
import { changeDescription } from './resources/change';
import { competitorDescription } from './resources/competitor';
import { digitalPrDescription } from './resources/digitalPr';
import { engineDescription } from './resources/engine';
import { gapDescription } from './resources/gap';
import { promptDescription } from './resources/prompt';
import { resultDescription } from './resources/result';
import { runDescription } from './resources/run';
import { sourceDescription } from './resources/source';
import { sourceGapDescription } from './resources/sourceGap';

export class Firemark implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Firemark',
		name: 'firemark',
		icon: { light: 'file:../../icons/firemark.svg', dark: 'file:../../icons/firemark.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Read AI visibility results from Firemark',
		defaults: {
			name: 'Firemark',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'firemarkApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: BASE_URL,
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Answer', value: 'answer' },
					{ name: 'Brand', value: 'brand' },
					{ name: 'Change', value: 'change' },
					{ name: 'Competitor', value: 'competitor' },
					{ name: 'Digital PR', value: 'digitalPr' },
					{ name: 'Engine', value: 'engine' },
					{ name: 'Gap', value: 'gap' },
					{ name: 'Prompt', value: 'prompt' },
					{ name: 'Result', value: 'result' },
					{ name: 'Run', value: 'run' },
					{ name: 'Source', value: 'source' },
					{ name: 'Source Gap', value: 'sourceGap' },
				],
				default: 'brand',
			},
			...answerDescription,
			...brandDescription,
			...changeDescription,
			...competitorDescription,
			...digitalPrDescription,
			...engineDescription,
			...gapDescription,
			...promptDescription,
			...resultDescription,
			...runDescription,
			...sourceDescription,
			...sourceGapDescription,
		],
	};

	methods = {
		listSearch: { searchBrands, searchRuns },
		loadOptions: { getGroups },
	};
}
