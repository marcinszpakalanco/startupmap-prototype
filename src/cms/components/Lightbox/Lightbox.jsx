// Full-screen view of an image (image block → "View full screen"). Esc, click outside or × closes.
import { Button as RButton, Modal, ModalOverlay, Dialog } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';

export function Lightbox({ src, onClose }) {
  return (
    <ModalOverlay isOpen onOpenChange={(o) => !o && onClose()} isDismissable className="lightbox">
      <Modal className="lightbox-modal"><Dialog aria-label="Image" className="lightbox-dialog">
        <img src={src} alt="" />
        <RButton aria-label="Close" className="btn-icon btn-icon--40 btn-icon--round lightbox-close" onPress={onClose}><Icon name="close" /></RButton>
      </Dialog></Modal>
    </ModalOverlay>
  );
}
