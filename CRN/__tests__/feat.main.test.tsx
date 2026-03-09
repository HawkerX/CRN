
import React from 'react';
import renderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-maps', () => 'MapView');
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  getCurrentPositionAsync: jest.fn(() => Promise.resolve({ coords: { latitude: 0, longitude: 0 } })),
}));

describe('Main Application Entry', () => {
  it('MS00: App and all its providers render successfully', async () => {
    let tree;
    await renderer.act(async () => {
      tree = renderer.create(<App />);
    });
    expect(tree).toBeTruthy();
  });
});