/**
 * @file App.test.tsx
 * @description Core "Smoke Test" for the CRN Mobile Application.
 * This test verifies that the root App component can initialize, render its 
 * initial state, and mount without crashing. It utilizes mocks for native 
 * features and UI libraries that aren't available in the Jest environment.
 */

/// <reference types="jest" />
import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

// 1. MOCK: UseColorScheme
jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  default: () => 'light',
}));

// 2. MOCK: Eva Icons (Prevents the JSX parsing error)
jest.mock('@ui-kitten/eva-icons', () => ({
  EvaIconsPack: {
    name: 'eva',
    icons: {},
  },
}));

describe('<App />', () => {
  it('renders successfully', async () => {
    let tree;
    await renderer.act(async () => {
      tree = renderer.create(<App />);
    });
    expect(tree).toBeTruthy();
  });
});