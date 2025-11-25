import { useEffect, useState } from 'react';
import { useBlocker } from 'react-router';
import { Modal } from 'antd';

interface UseFormNavigationBlockerOptions {
  /**
   * Custom modal title
   * @default 'Unsaved Changes'
   */
  title?: string;
  /**
   * Custom modal message
   * @default 'You have unsaved changes. Are you sure you want to leave this page?'
   */
  message?: string;
  /**
   * Text for the proceed button
   * @default 'Leave'
   */
  okText?: string;
  /**
   * Text for the cancel button
   * @default 'Stay'
   */
  cancelText?: string;
}

interface UseFormNavigationBlockerReturn {
  /**
   * Set to true when form has unsaved changes
   */
  hasUnsavedChanges: boolean;
  /**
   * Call this when form values change
   */
  setHasUnsavedChanges: (value: boolean) => void;
  /**
   * Call this before form submission to prevent blocking
   */
  markAsSubmitting: () => void;
  /**
   * Call this after failed submission to re-enable blocking
   */
  markSubmissionComplete: () => void;
  /**
   * Render this component in your JSX to show the confirmation modal
   */
  BlockerModal: React.ReactNode;
}

/**
 * Hook to block navigation when form has unsaved changes
 *
 * @example
 * ```tsx
 * const { hasUnsavedChanges, setHasUnsavedChanges, markAsSubmitting, BlockerModal } = useFormNavigationBlocker();
 *
 * const handleFormChange = () => {
 *   setHasUnsavedChanges(true);
 * };
 *
 * const handleSubmit = () => {
 *   markAsSubmitting();
 *   // ... submit logic
 * };
 *
 * return (
 *   <>
 *     <Form onValuesChange={handleFormChange}>
 *       // ... form fields
 *     </Form>
 *     {BlockerModal}
 *   </>
 * );
 * ```
 */
export const useFormNavigationBlocker = (options: UseFormNavigationBlockerOptions = {}): UseFormNavigationBlockerReturn => {
  const { title = 'Unsaved Changes', message = 'You have unsaved changes. Are you sure you want to leave this page?', okText = 'Leave', cancelText = 'Stay' } = options;

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Block navigation if there are unsaved changes
  const blocker = useBlocker(hasUnsavedChanges && !isSubmitting);

  // Handle browser back/forward/refresh
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges && !isSubmitting) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges, isSubmitting]);

  // Cleanup blocker on unmount if it's in a blocked state
  useEffect(() => {
    return () => {
      if (blocker.state === 'blocked') {
        blocker.reset?.();
      }
    };
  }, [blocker]);

  const handleProceed = () => {
    // Proceed first to ensure navigation happens
    blocker.proceed?.();
    // Then reset state (though component will likely unmount)
    setHasUnsavedChanges(false);
  };

  const markAsSubmitting = () => {
    setIsSubmitting(true);
    setHasUnsavedChanges(false);
  };

  const markSubmissionComplete = () => {
    setIsSubmitting(false);
  };

  const BlockerModal =
    blocker.state === 'blocked' ? (
      <Modal open={true} title={title} okText={okText} okType="danger" cancelText={cancelText} onOk={handleProceed} onCancel={() => blocker.reset?.()} maskClosable={false} keyboard={false}>
        {message}
      </Modal>
    ) : null;

  return {
    hasUnsavedChanges,
    setHasUnsavedChanges,
    markAsSubmitting,
    markSubmissionComplete,
    BlockerModal,
  };
};
