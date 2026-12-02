import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../test-utils/renderWithProviders';
import SocialWidgets from '../SocialWidgets';

describe('SocialWidgets', () => {
  it('mounts reader social widgets', () => {
    renderWithProviders(<SocialWidgets articleId="article-1" mode="reader" />);
    expect(screen.getByTestId('social-widgets-reader')).toBeInTheDocument();
  });

  it('mounts club social widgets', () => {
    renderWithProviders(<SocialWidgets articleId="clubs" mode="clubs" />);
    expect(screen.getByTestId('social-widgets-clubs')).toBeInTheDocument();
  });
});
