'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	tests: [ 'tests/jest/**' ]
};

// Shared by resources and tests (was resources/.eslintrc.json)
const resourcesConfig = [
	wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		rules: {
			'vue/html-self-closing': 'off',
			'vue/v-on-style': 'off',
			'vue/v-bind-style': 'off',
			'jsdoc/no-undefined-types': 'off',
			'mediawiki/msg-doc': 'off',
			'mediawiki/valid-package-file-require': 'off'
		}
	}
];

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'dist/',
		'dev/',
		'vendor/',
		'docs/',
		'coverage/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// jest.config.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: resourcesConfig
	},

	// Jest tests
	{
		files: rootDirs.tests,
		extends: [ resourcesConfig, wikimedia( 'jest' ) ],
		languageOptions: {
			sourceType: 'commonjs'
		},
		rules: {
			'max-len': 'off',
			// TODO: Fix the tests. Some fail if they return their promises.
			'jest/no-identical-title': 'off',
			'jest/no-standalone-expect': 'off',
			'jest/valid-expect-in-promise': 'off',
			'jest/valid-title': 'off'
		}
	}
] );
