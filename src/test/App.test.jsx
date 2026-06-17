import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../../App.jsx';

describe('App component', () => {
  it('renders character creation screen initially', () => {
    render(<App />);
    expect(screen.getByText('Financial Literacy RPG')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your name...')).toBeInTheDocument();
  });

  it('shows difficulty selection after entering name', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    expect(screen.getByText('Choose Your Difficulty')).toBeInTheDocument();
  });

  it('shows difficulty options', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    expect(screen.getByText('Apprentice')).toBeInTheDocument();
    expect(screen.getByText('Adventurer')).toBeInTheDocument();
    expect(screen.getByText('Expert')).toBeInTheDocument();
    expect(screen.getByText('Iron Man')).toBeInTheDocument();
  });

  it('starts game after selecting difficulty and clicking begin', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    expect(screen.getByText('Financial RPG Quest')).toBeInTheDocument();
    expect(screen.getByText('TestPlayer')).toBeInTheDocument();
  });

  it('disables continue button when name is empty', () => {
    render(<App />);
    const button = screen.getByText('Continue →');
    expect(button).toBeDisabled();
  });

  it('enables continue button when name is entered', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'Player' } });
    const button = screen.getByText('Continue →');
    expect(button).not.toBeDisabled();
  });

  it('shows dashboard view with navigation after game starts', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Quest Board')).toBeInTheDocument();
    expect(screen.getByText('Mini-Games')).toBeInTheDocument();
    expect(screen.getByText('Skill Tree')).toBeInTheDocument();
  });

  it('shows initial gold as 0', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    expect(screen.getByText('💰 0')).toBeInTheDocument();
  });

  it('shows level 1 after starting', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    expect(screen.getByText('Lv.1')).toBeInTheDocument();
  });

  it('navigates to quest board view', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    fireEvent.click(screen.getByText('Quest Board'));
    expect(screen.getByText('Welcome to Financial Freedom')).toBeInTheDocument();
  });

  it('navigates to skill tree view', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter your name...');
    fireEvent.change(input, { target: { value: 'TestPlayer' } });
    fireEvent.click(screen.getByText('Continue →'));
    fireEvent.click(screen.getByText('Begin Your Quest! ⚔️'));
    fireEvent.click(screen.getByText('Skill Tree'));
    expect(screen.getByText('🌳 Skill Tree')).toBeInTheDocument();
    expect(screen.getByText('Earning Branch')).toBeInTheDocument();
    expect(screen.getByText('Saving Branch')).toBeInTheDocument();
    expect(screen.getByText('Investing Branch')).toBeInTheDocument();
  });
});
