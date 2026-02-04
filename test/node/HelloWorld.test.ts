import { expect, test } from 'vitest'

test('renders element', () => {
  const element = document.createElement('span');
  element.textContent = 'Hello World!';
  element.id = 'greeting';
  document.body.append(element);

  const retrievedElement = document.getElementById('greeting');
  expect(retrievedElement?.textContent).toBe('Hello World!');
  retrievedElement?.offsetWidth; //?
});



