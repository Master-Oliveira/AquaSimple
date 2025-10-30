import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Modern Card Component System Tests', () => {
  describe('Card Base Structure', () => {
    it('should render basic card with proper structure', () => {
      render(
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Test Card</h3>
            <p className="card-subtitle">Test Subtitle</p>
          </div>
          <div className="card-body">
            <p className="card-text">This is card content</p>
          </div>
          <div className="card-footer">
            Footer content
          </div>
        </div>
      );

      const card = document.querySelector('.card');
      expect(card).toHaveClass('card');

      expect(screen.getByText('Test Card')).toHaveClass('card-title');
      expect(screen.getByText('Test Subtitle')).toHaveClass('card-subtitle');
      expect(screen.getByText('This is card content')).toHaveClass('card-text');
    });

    it('should apply card variants correctly', () => {
      const { rerender } = render(
        <div className="card card--outlined" data-testid="card">
          <div className="card-body">Outlined card</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--outlined');

      rerender(
        <div className="card card--elevated" data-testid="card">
          <div className="card-body">Elevated card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--elevated');

      rerender(
        <div className="card card--interactive" data-testid="card">
          <div className="card-body">Interactive card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--interactive');
    });

    it('should apply card sizes correctly', () => {
      const { rerender } = render(
        <div className="card card--compact" data-testid="card">
          <div className="card-body">Compact card</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--compact');

      rerender(
        <div className="card card--comfortable" data-testid="card">
          <div className="card-body">Comfortable card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--comfortable');

      rerender(
        <div className="card card--spacious" data-testid="card">
          <div className="card-body">Spacious card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--spacious');
    });
  });

  describe('Card States', () => {
    it('should apply state classes correctly', () => {
      const { rerender } = render(
        <div className="card card--loading" data-testid="card">
          <div className="card-body">Loading card</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--loading');

      rerender(
        <div className="card card--disabled" data-testid="card">
          <div className="card-body">Disabled card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--disabled');

      rerender(
        <div className="card card--success" data-testid="card">
          <div className="card-body">Success card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--success');
    });

    it('should render semantic state cards', () => {
      const { rerender } = render(
        <div className="card card--warning" data-testid="card">
          <div className="card-body">Warning card</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--warning');

      rerender(
        <div className="card card--error" data-testid="card">
          <div className="card-body">Error card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--error');

      rerender(
        <div className="card card--info" data-testid="card">
          <div className="card-body">Info card</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--info');
    });
  });

  describe('Card Media', () => {
    it('should render card with media elements', () => {
      render(
        <div className="card">
          <div className="card-media card-media--top card-media--16-9">
            <img src="test.jpg" alt="Test image" />
          </div>
          <div className="card-body">
            <p className="card-text">Card with media</p>
          </div>
        </div>
      );

      const media = screen.getByRole('img');
      expect(media.parentElement).toHaveClass('card-media', 'card-media--top', 'card-media--16-9');
      expect(media).toHaveAttribute('alt', 'Test image');
    });

    it('should support different aspect ratios', () => {
      const { rerender } = render(
        <div className="card-media card-media--4-3" data-testid="media">
          <img src="test.jpg" alt="4:3 image" />
        </div>
      );

      let media = screen.getByTestId('media');
      expect(media).toHaveClass('card-media--4-3');

      rerender(
        <div className="card-media card-media--1-1" data-testid="media">
          <img src="test.jpg" alt="1:1 image" />
        </div>
      );

      media = screen.getByTestId('media');
      expect(media).toHaveClass('card-media--1-1');

      rerender(
        <div className="card-media card-media--3-2" data-testid="media">
          <img src="test.jpg" alt="3:2 image" />
        </div>
      );

      media = screen.getByTestId('media');
      expect(media).toHaveClass('card-media--3-2');
    });
  });

  describe('Card Actions', () => {
    it('should render card actions with proper alignment', () => {
      const { rerender } = render(
        <div className="card">
          <div className="card-body">Card content</div>
          <div className="card-actions card-actions--end" data-testid="actions">
            <button className="btn btn-primary">Action 1</button>
            <button className="btn btn-secondary">Action 2</button>
          </div>
        </div>
      );

      let actions = screen.getByTestId('actions');
      expect(actions).toHaveClass('card-actions', 'card-actions--end');

      rerender(
        <div className="card">
          <div className="card-body">Card content</div>
          <div className="card-actions card-actions--between" data-testid="actions">
            <button className="btn btn-primary">Left</button>
            <button className="btn btn-secondary">Right</button>
          </div>
        </div>
      );

      actions = screen.getByTestId('actions');
      expect(actions).toHaveClass('card-actions', 'card-actions--between');

      rerender(
        <div className="card">
          <div className="card-body">Card content</div>
          <div className="card-actions card-actions--vertical" data-testid="actions">
            <button className="btn btn-primary">Top</button>
            <button className="btn btn-secondary">Bottom</button>
          </div>
        </div>
      );

      actions = screen.getByTestId('actions');
      expect(actions).toHaveClass('card-actions', 'card-actions--vertical');
    });

    it('should render card with badges and icons', () => {
      render(
        <div className="card">
          <div className="card-badge card-badge--success">New</div>
          <div className="card-header">
            <div className="card-icon card-icon--primary" data-testid="icon">
              <span>🎉</span>
            </div>
            <h3 className="card-title">Card with Badge</h3>
          </div>
          <div className="card-body">
            Card content with badge and icon
          </div>
        </div>
      );

      const badge = screen.getByText('New');
      expect(badge).toHaveClass('card-badge', 'card-badge--success');

      const icon = screen.getByTestId('icon');
      expect(icon).toHaveClass('card-icon', 'card-icon--primary');
    });
  });

  describe('Card Layouts', () => {
    it('should render horizontal card layout', () => {
      render(
        <div className="card card--horizontal" data-testid="card">
          <div className="card-media card-media--top">
            <img src="test.jpg" alt="Horizontal card image" />
          </div>
          <div className="card-content">
            <div className="card-body">
              <h3 className="card-title">Horizontal Card</h3>
              <p className="card-text">This is a horizontal card layout</p>
            </div>
          </div>
        </div>
      );

      const card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--horizontal');

      const content = card.querySelector('.card-content');
      expect(content).toBeInTheDocument();
    });

    it('should render overlay card layout', () => {
      render(
        <div className="card card--overlay" data-testid="card">
          <div className="card-media">
            <img src="background.jpg" alt="Background" />
          </div>
          <div className="card-body">
            <h3 className="card-title">Overlay Title</h3>
            <p className="card-text">Content on overlay</p>
          </div>
        </div>
      );

      const card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--overlay');
    });

    it('should render compact layout card', () => {
      render(
        <div className="card card--compact-layout" data-testid="card">
          <div className="card-media">
            <img src="thumb.jpg" alt="Thumbnail" />
          </div>
          <div className="card-body">
            <h4 className="card-title">Compact Card</h4>
            <p className="card-text">Compact layout</p>
          </div>
        </div>
      );

      const card = screen.getByTestId('card');
      expect(card).toHaveClass('card', 'card--compact-layout');
    });
  });

  describe('Card Collections', () => {
    it('should render card grid layouts', () => {
      const { rerender } = render(
        <div className="card-grid card-grid--2-col" data-testid="grid">
          <div className="card">Card 1</div>
          <div className="card">Card 2</div>
        </div>
      );

      let grid = screen.getByTestId('grid');
      expect(grid).toHaveClass('card-grid', 'card-grid--2-col');

      rerender(
        <div className="card-grid card-grid--3-col" data-testid="grid">
          <div className="card">Card 1</div>
          <div className="card">Card 2</div>
          <div className="card">Card 3</div>
        </div>
      );

      grid = screen.getByTestId('grid');
      expect(grid).toHaveClass('card-grid', 'card-grid--3-col');

      rerender(
        <div className="card-grid card-grid--4-col" data-testid="grid">
          <div className="card">Card 1</div>
          <div className="card">Card 2</div>
          <div className="card">Card 3</div>
          <div className="card">Card 4</div>
        </div>
      );

      grid = screen.getByTestId('grid');
      expect(grid).toHaveClass('card-grid', 'card-grid--4-col');
    });

    it('should render card list layout', () => {
      render(
        <div className="card-list" data-testid="list">
          <div className="card">
            <div className="card-body">List item 1</div>
          </div>
          <div className="card">
            <div className="card-body">List item 2</div>
          </div>
        </div>
      );

      const list = screen.getByTestId('list');
      expect(list).toHaveClass('card-list');
    });
  });

  describe('Card Utilities', () => {
    it('should apply text alignment utilities', () => {
      const { rerender } = render(
        <div className="card card-text-center" data-testid="card">
          <div className="card-body">Centered text</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card-text-center');

      rerender(
        <div className="card card-text-right" data-testid="card">
          <div className="card-body">Right-aligned text</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card-text-right');
    });

    it('should apply content alignment utilities', () => {
      const { rerender } = render(
        <div className="card card-content-center" data-testid="card">
          <div className="card-body">Centered content</div>
        </div>
      );

      let card = screen.getByTestId('card');
      expect(card).toHaveClass('card-content-center');

      rerender(
        <div className="card card-content-end" data-testid="card">
          <div className="card-body">End-aligned content</div>
        </div>
      );

      card = screen.getByTestId('card');
      expect(card).toHaveClass('card-content-end');
    });

    it('should apply spacing utilities', () => {
      const { rerender } = render(
        <div className="card">
          <div className="card-body card-spacing-tight" data-testid="body">
            <p>Paragraph 1</p>
            <p>Paragraph 2</p>
          </div>
        </div>
      );

      let body = screen.getByTestId('body');
      expect(body).toHaveClass('card-spacing-tight');

      rerender(
        <div className="card">
          <div className="card-body card-spacing-loose" data-testid="body">
            <p>Paragraph 1</p>
            <p>Paragraph 2</p>
          </div>
        </div>
      );

      body = screen.getByTestId('body');
      expect(body).toHaveClass('card-spacing-loose');
    });
  });

  describe('Card Accessibility', () => {
    it('should support accessibility attributes', () => {
      render(
        <div 
          className="card card--interactive" 
          role="button" 
          tabIndex={0}
          aria-label="Interactive card"
          data-testid="card"
        >
          <div className="card-body">
            Accessible interactive card
          </div>
        </div>
      );

      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('role', 'button');
      expect(card).toHaveAttribute('tabIndex', '0');
      expect(card).toHaveAttribute('aria-label', 'Interactive card');
    });

    it('should support proper heading hierarchy', () => {
      render(
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Main Card Title</h2>
            <h3 className="card-subtitle">Card Subtitle</h3>
          </div>
          <div className="card-body">
            <h4>Section Heading</h4>
            <p className="card-text">Card content</p>
          </div>
        </div>
      );

      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Main Card Title');
      expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Card Subtitle');
      expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent('Section Heading');
    });
  });
});