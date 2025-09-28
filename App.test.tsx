// Fix: Import Jest globals to resolve "Cannot find name" TypeScript errors for test functions.
import { jest, describe, beforeEach, test, expect } from '@jest/globals';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock @google/genai
jest.mock('@google/genai', () => ({
  GoogleGenAI: jest.fn().mockImplementation(() => ({
    models: {
      generateContent: jest.fn().mockResolvedValue({
        text: 'This is a mock AI response.',
      }),
    },
  })),
  Modality: {
    IMAGE: 'IMAGE',
    TEXT: 'TEXT',
  },
}));

// Mock utils.ts
jest.mock('./utils', () => ({
  imageUrlToBase64: jest.fn().mockResolvedValue({
    base64Data: 'mock_base64_data',
    mimeType: 'image/jpeg',
  }),
}));

describe('My Alex App Dashboard', () => {

  beforeEach(() => {
    // Clear mocks before each test
    jest.clearAllMocks();
  });

  test('renders correctly and shows the default historical places view', () => {
    render(<App />);
    
    // Check for the header of the default view
    expect(screen.getByText('Historical Places')).toBeInTheDocument();
    
    // Check for a card from the default view's data
    expect(screen.getByText('Bibliotheca Alexandrina')).toBeInTheDocument();
  });

  test('switches views when a sidebar navigation item is clicked', () => {
    render(<App />);
    
    // Default view is 'places'
    expect(screen.getByText('Historical Places')).toBeInTheDocument();

    // Click on the 'News' navigation item in the sidebar
    const newsButton = screen.getByRole('button', { name: /News/i });
    fireEvent.click(newsButton);

    // Check if the header and content have updated to the 'News' view
    expect(screen.getByText('Latest News')).toBeInTheDocument();
    expect(screen.getByText('Cafe Centennial Celebration')).toBeInTheDocument();
    expect(screen.queryByText('Historical Places')).not.toBeInTheDocument();
  });

  test('toggles the language between English and Arabic', () => {
    render(<App />);

    // Check for English content initially
    expect(screen.getByText('Historical Places')).toBeInTheDocument();
    expect(screen.getByText('Bibliotheca Alexandrina')).toBeInTheDocument();

    // Find and click the language toggle button
    const languageButton = screen.getByRole('button', { name: 'العربية' });
    fireEvent.click(languageButton);

    // Check for Arabic content
    expect(screen.getByText('أماكن تاريخية')).toBeInTheDocument();
    expect(screen.getByText('مكتبة الإسكندرية')).toBeInTheDocument();
    
    // Check that English content is gone
    expect(screen.queryByText('Historical Places')).not.toBeInTheDocument();

    // Toggle back to English
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByText('Historical Places')).toBeInTheDocument();
  });

  test('opens and closes the AI chat modal', () => {
    render(<App />);

    // The modal should be closed initially
    expect(screen.queryByText('AI Assistant')).not.toBeInTheDocument();

    // Click the floating action button to open the chat
    const fab = screen.getByLabelText('Open AI Chat');
    fireEvent.click(fab);

    // The modal should now be open
    expect(screen.getByText('AI Assistant')).toBeInTheDocument();

    // Find the close button by its new aria-label and click it
    const closeButton = screen.getByLabelText('Close chat');
    fireEvent.click(closeButton);

    // The modal should be closed again
    expect(screen.queryByText('AI Assistant')).not.toBeInTheDocument();
  });

  test('allows user to send a message and receive a mock response in chat', async () => {
    render(<App />);

    // Open the chat
    fireEvent.click(screen.getByLabelText('Open AI Chat'));

    // Find the input and send button
    const input = screen.getByPlaceholderText('Ask about Alexandria...');
    const sendButton = screen.getByLabelText('Send message');

    // Type a message and submit
    fireEvent.change(input, { target: { value: 'Hello Alex!' } });
    fireEvent.click(sendButton);

    // Check if the user's message appears
    expect(screen.getByText('Hello Alex!')).toBeInTheDocument();

    // Wait for the mock bot response to appear
    await waitFor(() => {
        expect(screen.getByText('This is a mock AI response.')).toBeInTheDocument();
    });
  });
});