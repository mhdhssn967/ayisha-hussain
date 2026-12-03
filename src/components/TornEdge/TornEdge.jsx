import './TornEdge.css';

/**
 * Hand-torn deckled paper edge placed at the top of each scrapbook chapter
 * so scrolling feels like moving across stacked sheets of physical paper.
 */
export function TornEdge({ fill }) {
  return (
    <div className="torn-edge" aria-hidden="true">
      <svg viewBox="0 0 1200 32" preserveAspectRatio="none">
        <path
          fill={fill}
          d="M0,18 L24,12 L48,20 L74,10 L102,17 L130,9 L158,19 L188,11 L216,18 L246,8 L278,19 L308,12 L338,21 L370,10 L402,17 L434,9 L466,18 L498,11 L530,20 L562,9 L594,17 L628,11 L660,19 L692,8 L724,18 L758,12 L790,20 L822,10 L856,17 L888,9 L920,19 L954,11 L986,18 L1018,9 L1050,19 L1084,12 L1116,20 L1148,10 L1176,17 L1200,12 L1200,32 L0,32 Z"
        />
      </svg>
    </div>
  );
}
