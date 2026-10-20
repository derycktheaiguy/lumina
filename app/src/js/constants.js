export const getInitMessages = (assistantName = 'Lumina') => [
  [
    `Hi, I'm ${assistantName}, your local-first personal assistant. I'm still evolving, but I'm here to help.`
  ],
  [
    `Want to follow the project?

- Regular progress updates: https://x.com/grenlouis
- Blog posts: https://blog.getleon.ai/
- Email updates: https://leonai.substack.com/subscribe`
  ],
  [
    `Come hang out on Discord: https://discord.gg/MNQqqKg
That's where people will help shape the ecosystem and build what comes next.`
  ],
  [
    'This assistant is built on the open-source Leon project. If you want to support upstream development: http://sponsor.getleon.ai/'
  ]
]

export const ASR_DISABLED_MESSAGE =
  'Voice mode is not enabled yet. Run /voice setup from the chat, wait for the resources to install, then restart Lumina by using /restart.'
