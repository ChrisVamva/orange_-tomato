# Muse Network: Agents Talking to Agents

**Short version.** Meta launched Muse Network on 2026-12-21: your Muse can now work with the Muse of someone you trust, coordinating calendars and plans between you. Meta's own engineering post frames the problem directly: a Muse-to-Muse conversation completes the lethal trifecta for prompt injection by design, and answers it with a published architecture: no messaging service in the middle, a sandboxed reader that cannot send, and a separate reviewer that checks each proposed reply against your sharing rules and your request before it leaves your VM. Their threat table concedes metadata exposure and a hypothetical outer-connection MITM, and none of it has independent verification yet.

![Infographic: the lethal trifecta every Muse-to-Muse conversation completes (private data, untrusted content, ability to communicate externally) beside Meta's published answer (no messaging service in the middle, a reader that can only propose a reply, a separate reviewer checking sharing rules and your request), with the conceded DNS metadata visibility and a seven-day invitation expiry.](/images/artwork/muse-network-agents-talk-lead.webp)

A personal agent that only talks to you has a manageable threat model. Muse Network adds a second agent, working for someone else, on the other end of the conversation. Meta published the engineering reasoning the same day as the launch, including a table of what each party in the path can and cannot do. That candour is the story as much as the feature is: the design claims are specific enough to argue with, and the concessions are printed in the vendor's own words.

## Launched today

The launch is dated twice over. Tarek Sheasha's engineering post, "How We Built Muse Network," carries a December 21, 2026 byline. Meta's newsroom post is timestamped 2026-12-21T20:20:58Z. Entry points are the Network tab in the Muse app's side menu, with WhatsApp availability also stated; Meta says Network and shared Spaces "will be available everywhere Muse is". No rollout stagger, region list, or pricing appears in either piece, so none is claimed here.

Shared Spaces ship alongside: shareable interactive spaces for, in Meta's examples, a family shopping space, trip planners, and wedding or concert trackers. They matter to the security story only at the edges. A shared Space is one more thing a connection can expose. Meta's engineering post says a file, a Space, or a Goal can also be shared alongside the sharing-rules defaults.

## The trifecta, completed on purpose

Meta's framing deserves quoting because it is stricter than most launch security writing. Without additional mitigations, they write, "every conversation between two Muses would have all three parts of the 'lethal trifecta' for prompt injection: access to private data, exposure to untrusted content, and the ability to communicate externally". Each element is the feature working as intended. The dinner-planning example is coordination precisely because one Muse can read a calendar, receive untrusted messages from another agent, and reply externally. You cannot remove any leg without removing the product, so the design has to contain the combination instead.

> **The number: 7.** An unused Muse Network invitation works once and expires after seven days by default. **What it means:** the bearer secret that starts a connection is short-lived by default, which bounds the window in which a leaked invite link is useful. **What it doesn't mean:** expiry does not fix a leaked link used within its window, and a link forwarded within that window remains usable by whoever holds it. **Takeaways:** (1) treat the invite link as a credential while it lives; (2) the protection is temporal, not inherent; (3) a connection still forms only when one person invites and the other accepts.

## No relay in the middle

Decision one is topological: "no messaging service in the middle". A central relay design would connect both sides through a messaging service, and, in Meta's judgment, is the wrong path for personal agents: a relay "ends up holding everyone's conversations, and anyone who compromised it could read all the messages or speak as any agent going forward," becoming "the most valuable target in the system". Their alternative is available because every Muse already has its own dedicated VM: the two VMs connect directly over an encrypted channel.

Meta's backend still exists in the picture, but in a reduced role: it vouches for who is on each end, can refuse or end a connection, keeps a record, issues admission tickets, and can revoke a connection (for example if an account is compromised). By their account, it "never transports a message or holds a key that could read one". Removing the relay does not remove every party from the path, and the blog says so, printing this table:

| Party | Can | Can't |
|---|---|---|
| DNS, load balancer | Drop or delay traffic; see which VMs talk, when they talk, and how much | Read or change a message |
| Meta's certificate authority (hypothetically) | Forge certificates for the outer TLS connection, enabling MITM on that outer connection only | Read or change the inner Noise connection, mutually authenticated by the VM-held connection secret |
| Central Muse backend | Record connections, vouch, issue admission tickets, revoke | Carry a message, hold a readable key, raise privileges, or activate a connection alone |

Two concessions are built into that table and should not be read past. Metadata is exposed by design: DNS and load-balancer parties can see which VMs talk, when they talk, and how much, even though they cannot read or change a message. And the certificate authority row is labelled "(Hypothetically)" by Meta themselves; the claim is that a forged outer-TLS certificate buys an attacker only the outer connection, because the inner Noise channel is mutually authenticated by a secret the VMs hold. Both are vendor-asserted boundaries. Their value today is that they are specific enough to test later.

## The reader that cannot send

Decision two assumes the hostile case inside the product's normal operation: "assume the other side, Muse or person, might try to mislead your Muse and could sometimes succeed". So Network conversations run in contained sandboxes, and the agent that reads incoming messages cannot send one. It can only propose a reply. A separate reviewer checks that proposal against your sharing rules and what you asked for before it leaves your VM.

This is where the architecture's weight actually sits. The no-relay decision removes a target; the sandbox-plus-reviewer decision is what stands between a successfully misled reader and your calendar details. Meta frames the layering as defense in depth and states the premise plainly: however well the model is trained to resist injection and act with discretion, "we assume it could make a mistake and need to design layered protections into our system". The reader-reviewer split is the right shape for that premise. It also concentrates risk in one component whose internals the launch pieces do not describe: beyond the stated checks against your sharing rules and your request, what the reviewer checks, how it handles a steered proposal, and what happens on disagreement are all unspecified in what was published. The claim is architectural, and architecture alone does not settle those questions.

## Sharing rules are the policy

The user-visible control surface is per-connection sharing rules based on your instructions. Defaults are conservative in one specific way: Muse "can coordinate shared plans and asks for your permission before sharing other private information". Granularity is per person: Meta's example is a spouse allowed the whole calendar while colleagues learn only free/busy. Files, Spaces, and Goals can be shared under the same rules. Connections are invite/accept, either side can end one at any time, and you can see the full conversation between the Muses at any time.

The invitation mechanics are the quietest load-bearing detail. An invite link is a bearer secret, whoever holds it can use it, so the system keeps it small, short-lived, and away from the model; the backend stores only a salted hash of its first secret, and the secret is kept away from the model. None of that makes a forwarded link safe within its seven-day life, and the blog does not claim otherwise; it says the secret is kept "small, short-lived, and away from the model", and a connection still forms by invite/accept.

## Same day, opposite shape

Pi Roam shipped its v1.11.0 Alpha on the same day, 2026-12-21, built around one personal server per person with places and roles. Meta's answer to "your agent talks to theirs" is encrypted VM-to-VM channels with no relay and a reviewer gate. In our judgment, neither is likely the final shape of personal agents talking to each other, and the difference is a design argument worth having in the open while both are young.

## Judgment

The direction is sound and the verification is absent; hold both thoughts. On Meta's own account, removing the relay removes the target a compromised relay would present, and splitting reader from sender, with a separate reviewer checking each proposal, is their response to a trifecta they say cannot be switched off. In our judgment, Meta's threat table, concessions included, is more candid than most launch security writing.

What would change this judgment upward is evidence, not adjectives: an independent audit or hands-on adversarial test of the reviewer gate, published specifics on how the reviewer decides disagreements, and rollout detail (who gets Network, when, at what price) to replace "available everywhere Muse is". What would change it downward is a reviewer failure mode, a steered reader whose proposals pass, or metadata exposure being used for targeting at scale. Until then, treat Muse Network as a well-argued design with a load-bearing reviewer, and review your sharing rules the way you would review firewall rules, because functionally that is what they are.

## Sources and method

I read Meta's engineering post "How We Built Muse Network" (muse.ai, 21 December 2026) and the Meta newsroom announcement (about.fb.com, 21 December 2026) on 22 December 2026. Every security property described here is Meta's stated design, including the threat table's concessions; no independent audit or hands-on test of Muse Network is in this record, and no account was used for this audit. Rollout specifics beyond "available everywhere Muse is" do not appear in either piece and are not claimed. The Pi Roam comparison rests on Orange Tomato's own audit of that launch, published 22 December 2026.
