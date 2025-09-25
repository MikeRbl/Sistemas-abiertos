import { CapitalizadorPipe } from './capitalizador.pipe';

describe('CapitalizadorPipe', () => {
  it('create an instance', () => {
    const pipe = new CapitalizadorPipe();
    expect(pipe).toBeTruthy();
  });
});
