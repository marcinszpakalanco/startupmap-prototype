// Modal dialog (Figma "dialog", 480 wide): title, close button, content, buttons at the bottom.
import { Button as RButton, Modal, ModalOverlay, Dialog, Heading } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';

export function DialogBox({ isOpen, onClose, title, children, action, className }) {
  return (
    <ModalOverlay isOpen={isOpen} onOpenChange={(o) => !o && onClose()} isDismissable className="overlay">
      <Modal className={cx('dialog', className)}>
        <Dialog className="dialog-inner">
          <div className="dialog-top">
            <Heading slot="title" className="dialog-title">{title}</Heading>
            <RButton aria-label="Close" className="btn-icon btn-icon--40 dialog-close" onPress={onClose}><Icon name="close" /></RButton>
          </div>
          <div className="dialog-content">{children}</div>
          <div className="dialog-bottom">{action}</div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
