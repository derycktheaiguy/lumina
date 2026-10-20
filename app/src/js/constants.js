export const getInitMessages = (assistantName = 'Lumina') => [
  [
    `Hi, I'm ${assistantName}, your local-first personal assistant. I'm still evolving, but I'm here to help.`
  ]
]

export const ASR_DISABLED_MESSAGE =
  'Voice mode is not enabled yet. Run /voice setup from the chat, wait for the resources to install, then restart Lumina by using /restart.'
