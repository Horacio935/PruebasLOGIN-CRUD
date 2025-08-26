// jest.config.mjs
export default {
  testEnvironment: 'node',
  verbose: true,
  testMatch: ['**/tests/jest/**/*.test.mjs'],
  moduleFileExtensions: ['mjs', 'js', 'json'],
  transform: {}, // sin Babel, puro ESM
  collectCoverageFrom: ['app/**/*.js'],
  coverageDirectory: 'coverage-jest'
};
    