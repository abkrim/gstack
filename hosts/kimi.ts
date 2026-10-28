import { defineHost, sharedRuntimeRoot } from './define-host';

// Kimi Code (Moonshot AI's CLI) reads global skills from ~/.kimi-code/skills, so
// both the linked skills and the runtime root live under .kimi-code/. It runs
// shell commands, which is what makes the preambles and the bin/ helpers work,
// but it offers no plan-mode transition and no structured question tool: that is
// exactly the defineHost() experimental default (prose questions, no delegation,
// advisory safety hooks), so only what differs from that default is set here.
// Learnings stay at the default 'basic' — there is no cross-project index to
// read — and the GBRAIN resolvers stay suppressed by the default too.
const kimi = defineHost({
  name: 'kimi',
  displayName: 'Kimi Code',

  globalRoot: '.kimi-code/skills/gstack',
  localSkillRoot: '.kimi-code/skills/gstack',
  hostSubdir: '.kimi-code',

  // No skill is skipped: the host contract keeps the `codex` skill (the
  // outside-reviewer workflow) on every host except Codex itself.

  // Beyond the derived .claude/* trio: prose that names OpenCode's config tree
  // or the Codex .agents/ tree must land on Kimi's own paths.
  extraPathRewrites: [
    { from: '~/.config/opencode/skills/gstack', to: '~/.kimi-code/skills/gstack' },
    { from: '.config/opencode/skills/gstack', to: '.kimi-code/skills/gstack' },
    { from: '~/.agents/skills/gstack', to: '~/.kimi-code/skills/gstack' },
    { from: '.agents/skills/gstack', to: '.kimi-code/skills/gstack' },
  ],

  // Kimi reads the QA assets as $GSTACK_ROOT/<path>, on top of the shared set.
  runtimeRoot: sharedRuntimeRoot(['qa/templates', 'qa/references']),
});

export default kimi;
