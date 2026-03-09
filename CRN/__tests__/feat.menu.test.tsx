import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

describe('Navigation Components', () => {
  it('SM00: App menu infrastructure renders successfully', async () => {
    let tree;
    await renderer.act(async () => {
      tree = renderer.create(<App />);
    });
    expect(tree).toBeTruthy();
  });
});