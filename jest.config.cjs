module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/test/setup.cjs'],
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  moduleNameMapper: {
    '\\.css$': '<rootDir>/test/styleMock.cjs',
    '^\\./exchangeConfig$': '<rootDir>/test/exchangeConfigMock.cjs',
  },
};
