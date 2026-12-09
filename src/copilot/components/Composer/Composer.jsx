// Message box under the chat (Figma "copilot-text-input"). Visual only in the prototype.
import { Ic } from '../Ic/Ic.jsx';

export function Composer() {
  return (
      <div className="composer">
        <div className="box">
          <textarea placeholder="Ask me anything..." aria-label="Message" />
          <div className="row">
            <button className="ib ib40 motion-feedback-hover" aria-label="Add"><Ic k="plus20" /></button>
            <button className="ib ib40 motion-feedback-hover" aria-label="Search the web"><Ic k="globe" /></button>
            <span className="spacer" />
            <button className="ib ib40 motion-feedback-hover" aria-label="Voice"><Ic k="mic" /></button>
            <button className="send motion-feedback-press" aria-label="Send"><Ic k="arrow_up" /></button>
          </div>
        </div>
      </div>
  );
}
