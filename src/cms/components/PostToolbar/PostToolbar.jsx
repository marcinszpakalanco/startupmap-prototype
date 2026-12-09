// Top bar of the post editor: back, title, status badge, autosave text, Publish, ⋮ post actions.
import { Button as RButton, MenuTrigger, Menu, MenuItem, Popover, Separator } from 'react-aria-components';
import { Icon } from '../../../shared/Icon.jsx';
import { cx } from '../../../shared/cx.js';
import { Badge } from '../Badge/Badge.jsx';
import { menuItemClass as menuCls } from '../Menu/menuItemClass.js';

/** status: [label, badge tone]; onMenu(key): 'preview' | 'share' | 'schedule' | 'unpublish' | 'archive' | 'delete' */
export function PostToolbar({ title, status, saved, publishLabel, isPublished: isPub, onBack, onPublish, menuOpen, setMenuOpen, onMenu }) {
  return (
    <header className="toolbar">
      <RButton aria-label="Back to posts" className="btn-icon btn-icon--32 toolbar-back" onPress={onBack}><Icon name="arrow-left" /></RButton>
      <span className="toolbar-title">{title || 'Add new entity'}</span>
      <div className="toolbar-right">
        <Badge tone={status[1]} key={status[0]} className="toolbar-status pop">{status[0]}</Badge>
        <span className="toolbar-saved" key={saved} aria-live="polite">{saved}</span>
        <RButton className="btn btn--32 btn--primary" onPress={onPublish}><span className="swap" key={publishLabel}>{publishLabel}</span></RButton>
        <MenuTrigger isOpen={menuOpen} onOpenChange={setMenuOpen}>
          <RButton aria-label="Post actions" className="btn-icon btn-icon--32 btn-icon--round toolbar-more"><Icon name="more-vertical" /></RButton>
          <Popover placement="bottom end" offset={14} crossOffset={8} containerPadding={4} shouldFlip={false} className="menus menus--240">
            <Menu className="menus-list" onAction={onMenu} disabledKeys={isPub ? [] : ['share']}>
              <MenuItem id="preview" textValue="Preview on avcf.com" className={menuCls}><Icon name="eye" /><span className="menu-item-text">Preview on avcf.com</span></MenuItem>
              <MenuItem id="share" textValue={isPub ? 'Share with a prospect…' : 'Share (publish first)'} className={menuCls}><Icon name="share" /><span className="menu-item-text">{isPub ? 'Share with a prospect…' : 'Share (publish first)'}</span></MenuItem>
              {!isPub && <MenuItem id="schedule" textValue="Schedule…" className={menuCls}><Icon name="calendar" /><span className="menu-item-text">Schedule…</span></MenuItem>}
              {isPub && <MenuItem id="unpublish" textValue="Unpublish" className={menuCls}><Icon name="eye-off" /><span className="menu-item-text">Unpublish</span></MenuItem>}
              {isPub && <MenuItem id="archive" textValue="Archive" className={menuCls}><Icon name="archive" /><span className="menu-item-text">Archive</span></MenuItem>}
              <Separator className="menu-sep" />
              <MenuItem id="delete" textValue="Delete post…" className={(s) => cx(menuCls(s), 'menu-item--critical')}><Icon name="delete" /><span className="menu-item-text">Delete post…</span></MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </div>
    </header>
  );
}
