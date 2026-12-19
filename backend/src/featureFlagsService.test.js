import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getFeatureFlags, setFeatureFlag, watchFeatureFlags } from './featureFlagsService.js';
import { resetFeatureFlags } from './featureFlagsStore.js';

describe('feature flags', () => {
  beforeEach(() => resetFeatureFlags());

  it('содержит выключенный флаг карточек по умолчанию', () => {
    assert.deepEqual(getFeatureFlags(), { flags: { 'show-card-v2': false } });
  });

  it('переключает любой флаг и уведомляет подписчиков', () => {
    const events = [];
    const unsubscribe = watchFeatureFlags((payload) => events.push(payload));

    const result = setFeatureFlag('new-navigation', true);
    assert.equal(result.flags['new-navigation'], true);
    assert.equal(getFeatureFlags().flags['show-card-v2'], false);
    assert.deepEqual(events, [result]);

    unsubscribe();
    setFeatureFlag('new-navigation', false);
    assert.equal(events.length, 1);
  });
});
