import angular from '@angular-eslint/eslint-plugin';
import angularTemplate from '@angular-eslint/eslint-plugin-template';
import tseslint from 'typescript-eslint';

export default [
	{
		ignores: ['projects/**/*', 'dist/**/*', 'coverage/**/*'],
	},
	...tseslint.config(
		{
			files: ['**/*.ts'],
			extends: [tseslint.configs.recommended],
			plugins: {
				'@angular-eslint': angular,
			},
			processor: angular.processors.extractInlineTemplates,
			rules: {
				...angular.configs.recommended.rules,
			},
		},
		{
			files: ['**/*.html'],
			plugins: {
				'@angular-eslint/template': angularTemplate,
			},
			languageOptions: {
				parser: angularTemplate.parser,
			},
			rules: {
				...angularTemplate.configs.recommended.rules,
			},
		}
	),
];
