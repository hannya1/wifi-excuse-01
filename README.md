[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Leaderboard rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hannya1/wifi-excuse-01/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard)
[![Bounty reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hannya1/wifi-excuse-01/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

# Who's a Good Router?

> I dropped your call because the microwave said, "Who's a good router?" Try holding a 5 GHz signal while wagging both antennas.

The router speaks for itself, turning microwave interference into an irresistible compliment. The last image makes its antennas a wagging tail: a quick, concrete twist that works out loud without explanation. The microwave, 5 GHz signal, and antennas keep the joke rooted in Wi-Fi, while the router's need for praise gives it a personality.

## How it works

Run with Node.js 22.18+ (or Node.js 22.6+ with `--experimental-strip-types`), without dependencies or a build step:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-excuse-check node main.ts
```

`main.ts` stores one fixed excuse, validates its content and 200-character limit, creates the output directory, and writes UTF-8 `entry.txt` with no trailing newline. The output directory defaults to `/output`. It logs the character count, target path, and excuse.
