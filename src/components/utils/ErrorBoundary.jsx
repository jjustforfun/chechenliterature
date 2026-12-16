import { Component } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '@/hooks/useTranslation';
import Button from '@/components/ui/Button';
import './ErrorBoundary.css';

class ErrorBoundaryInner extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { title, retryLabel, homeLabel } = this.props;
    return (
      <div className="error-boundary" role="alert">
        <h1 className="error-boundary__title">{title}</h1>
        <div className="error-boundary__actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => this.setState({ hasError: false })}
          >
            {retryLabel}
          </Button>
          <Link to="/" className="btn btn--primary btn--md">
            {homeLabel}
          </Link>
        </div>
      </div>
    );
  }
}

export default function ErrorBoundary({ children }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  return (
    <ErrorBoundaryInner
      resetKey={pathname}
      title={t('unexpected_error_title')}
      retryLabel={t('retry')}
      homeLabel={t('go_home')}
    >
      {children}
    </ErrorBoundaryInner>
  );
}
