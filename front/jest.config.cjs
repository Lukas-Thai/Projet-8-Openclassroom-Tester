module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs'],
  testMatch: ['<rootDir>/Tests/**/*.test.jsx'],
  collectCoverageFrom: [
    'src/components/Banner.jsx',
    'src/components/Rating.jsx',
    'src/components/Carousel.jsx',
    'src/components/Collapse.jsx',
  ],
}
