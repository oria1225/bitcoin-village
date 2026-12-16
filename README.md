# Village Ledger: Reinventing Bitcoin in 2008

An interactive, browser-only educational simulation set in a Chinese village whose paper credit ledger has lost the community's trust. Players first cheat successfully, then repair the system level by level:

1. **Prevent impersonation** with public-key signatures.
2. **Prevent history tampering** with a hash chain and low-difficulty proof of work.
3. **Prevent double spending** with simulated nodes, a fork, confirmations, and the heaviest-chain rule.

A village-coin issuance panel introduces block rewards, accelerated halving, and a supply cap as an auxiliary monetary-policy view.

## Run locally

Web Crypto requires a secure context. From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Safety and simplifications

- This is a local teaching simulation. It does not connect to the Bitcoin network and never handles real assets or real private keys.
- Demo private keys are generated in browser memory and disappear on refresh.
- The project uses account balances, not Bitcoin UTXOs.
- Web Crypto uses ECDSA P-256 here, not Bitcoin's secp256k1.
- The three nodes are simulated in one page, not a real peer-to-peer network.
- Halving is accelerated for teaching.
- No third-party libraries, CDNs, analytics, backend, or API keys are used.

## AI and authorship disclosure

Generative AI tools were used and must be disclosed in the Devpost submission:

- **Claude** — scope reduction, schedule, rules and scoring review.
- **Gemini** — village narrative, learning-experience and monetary-policy visualization suggestions.
- **Muse** — security review, technical evaluation, and implementation assistance for the browser simulation.
- **Chen** — project direction, product choices, and the monetary-policy halving formula in `policy.js`.

Codex did not contribute code to this version because its quota was exhausted before the implementation prompt was sent. Update this disclosure if that changes.

## Submission checklist

- [x] Chen completes and tests `policy.js`.
- [x] Play through all three levels without instructions.
- [ ] Record a demo video with notifications and account details hidden.
- [ ] Publish this as a separate public repository with incremental version history.
- [ ] List every AI tool actually used in the Devpost description.
- [ ] Do not claim Adaption usage unless the project genuinely uses it.
