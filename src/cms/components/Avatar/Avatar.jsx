// Round photo of a person. Sizes from Figma: 20 (lists, properties) and 32 (navigation).
import { cx } from '../../../shared/cx.js';
import { photo as photoUrl } from '../../data/demo.js';

export function Avatar({ photo, size = 20 }) {
  return <span className={cx('avatar', `avatar--${size}`)} aria-hidden="true"><img src={photoUrl(photo)} alt="" /></span>;
}
