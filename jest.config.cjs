module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  moduleNameMapper: {
    '\\.css$': '<rootDir>/test/styleMock.cjs',
    '^\\./exchangeConfig$': '<rootDir>/test/exchangeConfigMock.cjs',
  },
};
