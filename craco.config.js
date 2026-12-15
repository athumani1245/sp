module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.resolve.fallback = {
        ...webpackConfig.resolve.fallback,
        http: false,
        https: false,
        zlib: false,
        stream: false,
        url: false,
        assert: false,
        util: false,
      };
      return webpackConfig;
    },
  },
  jest: {
    configure: {
      moduleNameMapper: {
        // Jest 27 ignores package "exports", which antd 6 relies on
        '^@rc-component/picker/(locale|generate)/(.*)$': '<rootDir>/node_modules/@rc-component/picker/lib/$1/$2',
      },
    },
  },
};
