import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

describe('Home Page Unit Test', () => {
    it('renders the Home component', () => {
    render(
        <BrowserRouter>
        <Home />
        </BrowserRouter>
    );
    expect(document.body).toBeTruthy();});
});
