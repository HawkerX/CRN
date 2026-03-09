/// <reference types="jest" />
import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  default: () => 'light',
}));

describe('App Health', () => {
  it('HAP00: App page renders successfully', async () => {
    let tree;
    await renderer.act(async () => {
      tree = renderer.create(<App />);
    });
    expect(tree).toBeTruthy();
  });
});