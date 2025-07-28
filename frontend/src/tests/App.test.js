import React from 'react';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import '@testing-library/jest-dom';

import App from '../pages/App';
import Items from '../pages/Items';
import ItemDetail from '../pages/ItemDetail';

const renderWithRouter = (initialEntries) => {
    const router = createMemoryRouter(
        [
            {
                path: '*',
                element: <App />,
            }

        ],
        {
            initialEntries,
            future: {
                v7_startTransition: true,
                v7_relativeSplatPath: true,
            },
        }
    );

    return render(<RouterProvider router={router} />);
};

test('renders Items list on root route', () => {
    renderWithRouter(['/']);

    const heading = screen.getByPlaceholderText(/search items/i);
    expect(heading).toBeInTheDocument();
});

test('shows "Items" link when not on root path', () => {
    renderWithRouter(['/items/1']);

    const link = screen.getByText(/items/i);
    expect(link).toBeInTheDocument();
});

beforeAll(() => {
    const warn = console.warn;
    console.warn = (...args) => {
        if (
            args[0] &&
            args[0].includes('⚠️ React Router Future Flag Warning')
        ) return;
        warn(...args);
    };
});

