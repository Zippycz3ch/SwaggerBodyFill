import { examples } from './examples';
import { generateBodies } from './generateBodies';
import { nonValidGenerateBodies } from './nonvalidgenerateBodies';

test('all random request examples are valid and generate usable bodies', () => {
  expect(examples.length).toBeGreaterThan(46);

  const requestBodies = examples.map((example) => JSON.parse(example));
  expect(requestBodies.some((body) => Object.values(body).some(
    (value) => Array.isArray(value) && value.some((item) => item && typeof item === 'object')
  ))).toBe(true);

  requestBodies.forEach((requestBody) => {
    expect(generateBodies(requestBody)).toHaveLength(4);
    expect(nonValidGenerateBodies(requestBody)).toBeInstanceOf(Object);
  });
});
