module.exports = {
  apps: [
    {
      name: 'questions-basti',
      cwd: '/home/basti/projects/agentboard/questions-website',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3031',
      env: {
        NEXT_PUBLIC_PERSON: 'basti',
      },
    },
    {
      name: 'questions-yannick',
      cwd: '/home/basti/projects/agentboard/questions-website',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3032',
      env: {
        NEXT_PUBLIC_PERSON: 'yannick',
      },
    },
  ],
}
