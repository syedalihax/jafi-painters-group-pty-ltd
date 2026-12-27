const nextConfig = {
  async redirects() {
    return [
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'interior'}],
        destination: '/services/interior-painting',
        permanent: true,
      },
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'interior-painting'}],
        destination: '/services/interior-painting',
        permanent: true,
      },
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'exterior'}],
        destination: '/services/exterior-painting',
        permanent: true,
      },
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'exterior-painting'}],
        destination: '/services/exterior-painting',
        permanent: true,
      },
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'commercial'}],
        destination: '/services/commercial-painting',
        permanent: true,
      },
      {
        source: '/services',
        has: [{type: 'query', key: 'tab', value: 'commercial-strata'}],
        destination: '/services/commercial-painting',
        permanent: true,
      },
      {
        source: '/services/epoxy-flooring',
        destination: '/services/epoxy-flooring-melbourne',
        permanent: true,
      },
      {
        source: '/services/renovation-painting',
        destination: '/services/renovation-painting-melbourne',
        permanent: true,
      },
      {
        source: '/services/epoxy-flake-flooring',
        destination: '/services/epoxy-flake-flooring-melbourne',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
