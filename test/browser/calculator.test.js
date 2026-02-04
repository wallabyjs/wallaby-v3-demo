import { it, expect, describe, vi, afterAll, afterEach } from 'vitest';
import { add, multiply, slowFibonacci } from '../../src/calculator'

it('adds numbers', () => {
  const foo = 'bar'; //?
  expect(add(1, 2)).toBe(3);
});

it('multiplies numbers', () => {
  console.log(new Date());
  expect(multiply(3, 2)).toBe(6);
});

it('is slow for larger numbers', () => {
  // increase this number SLOWLY to create heavy load
  // values larger than 40 will be rejected, as they will result in very
  // lengthy execution times (Vitest's 5000ms timeout only applies to async code;
  // it will not interrupt a hot test like this)
  console.table('calculator logging');
  const f = 123; //?
  console.log(new Date());
  expect(slowFibonacci(25)).toBe(75025);
});

describe("Logger", () => {
  const consoleMock = vi.spyOn(console, "log").mockImplementation(() => undefined);

  // afterAll(() => {
  //   consoleMock.mockReset();
  // });

  // afterEach(() => {
  //   consoleMock.mockClear();
  // });

  // it("should mock console object variable", () => {
  //   consoleMock.mockClear();
  //   console.log("Hello World");
  //   expect(consoleMock).toHaveBeenCalledOnce(); // ❌ wallaby throws error here
  // });
});