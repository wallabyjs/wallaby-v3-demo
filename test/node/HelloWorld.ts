export default function createGreetingElement({ name, id }: { name: string, id: string }): HTMLDivElement {
  const d = document.createElement('div')
  d.textContent = 'Hello ' + name + '!';
  d.className ='greeting';
  d.id = id;
  document.body.appendChild(d);
}
