const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    // Check this line. Is port 4201 configured?
    dashboard: 'http://localhost:4201/remoteEntry.js',
    assets:    'http://localhost:4202/remoteEntry.js',
    findings:    'http://localhost:4203/remoteEntry.js',
    users:    'http://localhost:4204/remoteEntry.js',
    settings:    'http://localhost:4205/remoteEntry.js',
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
    }),
  },
});
