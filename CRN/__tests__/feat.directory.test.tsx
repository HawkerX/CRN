import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

jest.mock('@ui-kitten/eva-icons', () => ({
  EvaIconsPack: () => null,
}));

describe('Directory Integration', () => {
  it('DS00: Directory infrastructure renders successfully within App context', async () => {
    let tree;
    await renderer.act(async () => {
      tree = renderer.create(<App />);
    });
    expect(tree).toBeTruthy();
  });
});