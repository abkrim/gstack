/**
 * Every per-host skill linker in setup must skip skills the install disabled
 * (gstack-config disabled_skills). The Kimi linker was added without that
 * check and kept registering gstack-ship after `disabled_skills: ship`.
 */
import { describe, expect, test } from 'bun:test';
import * as fs from 'fs';
import * as path from 'path';

const setup = fs.readFileSync(path.resolve(import.meta.dir, '..', 'setup'), 'utf8');

function bodies(): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  const re = /^(link_[a-z]+_skill_dirs)\(\) \{\n([\s\S]*?)^\}/gm;
  for (let m; (m = re.exec(setup)); ) out.push([m[1], m[2]]);
  return out;
}

describe('setup host linkers honor disabled_skills', () => {
  test('the linkers are found', () => {
    expect(bodies().map(([n]) => n)).toContain('link_kimi_skill_dirs');
  });

  for (const [name, body] of bodies()) {
    if (!body.includes('/gstack*/')) continue;
    test(`${name} skips disabled skills`, () => {
      expect(body).toContain('${_DISABLED_SKILLS:- }');
      expect(body).toContain('_remove_disabled_host_entry');
    });
  }
});
