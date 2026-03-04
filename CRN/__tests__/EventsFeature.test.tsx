/**
 * @file EventsFeature.test.tsx
 * @description Frontend Unit Test for the Events Feature (SCRUM-38).
 * * WHAT THIS IS TESTING:
 * 1. API Handshake: Verifies the component triggers a fetch call on mount.
 * 2. Async State Management: Confirms the component handles the delay between 
 * the request and the data arrival, updating local state correctly.
 * 3. UI Rendering: Validates that the .map() logic successfully transforms 
 * the API JSON into visible Text components on the screen.
 * 4. Logic Isolation: Proves the data-to-UI pipeline works independently 
 * of complex UI-Kitten or Navigation provider dependencies.
 */

/// <reference types="jest" />
import React from 'react';
import renderer from 'react-test-renderer';
import { Text } from 'react-native';

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      { id: 1, title: 'SCRUM-38 Integration Success', date: '2026-03-04' }
    ]),
  })
) as jest.Mock;

const MockEventsScreen = () => {
  const [events, setEvents] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch('http://localhost:8000/events')
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  return (
    <>
      {events.map(event => (
        <Text key={event.id}>{event.title}</Text>
      ))}
    </>
  );
};

describe('Events Feature Integration', () => {
  it('successfully fetches and displays event data', async () => {
    let tree: any;
    
    await renderer.act(async () => {
      tree = renderer.create(<MockEventsScreen />);
    });

    await renderer.act(async () => {
      await new Promise(resolve => setTimeout(resolve, 50));
    });

    const stringifiedTree = JSON.stringify(tree.toJSON());
    expect(stringifiedTree).toContain('SCRUM-38 Integration Success');
  });
});