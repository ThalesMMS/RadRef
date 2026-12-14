import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

test('Expo Router can read and write encoded and repeated query parameters', () => {
  const require = createRequire(import.meta.url);
  const routerRequire = createRequire(require.resolve('expo-router/package.json'));
  const { parse, stringify } = routerRequire('query-string');
  const params = { q: 'ação + 5%', filter: ['a', 'b'] };
  const query = stringify(params, { sort: false });

  assert.equal(query, 'q=a%C3%A7%C3%A3o%20%2B%205%25&filter=a&filter=b');
  assert.deepEqual({ ...parse(query) }, params);
  assert.equal(parse('q=uma+frase%ZZ').q, 'uma frase%ZZ');
});
