// signals.js — the honest "is it really a deal" verdict for each deal.
// Four levels only. The label is text, never colour alone, and every badge
// carries its evidence line so a shopper can see WHY it earned the verdict.

export const SIGNALS = {
  'TRUE LOW': {
    label: 'TRUE LOW',
    tag: 'Lowest ever',
    cls: 'sig-low',
    blurb: 'The lowest price ever recorded for this product, per the named source.',
  },
  STRONG: {
    label: 'STRONG',
    tag: 'Great price',
    cls: 'sig-strong',
    blurb: 'A deep cut — big % off, a first-time drop, or a flagship rarely this cheap.',
  },
  ROUTINE: {
    label: 'ROUTINE',
    tag: 'Typical sale',
    cls: 'sig-routine',
    blurb: 'A small cut, a price seen often, or a discount measured against a raised list price.',
  },
  INFLATED: {
    label: 'INFLATED',
    tag: 'Check the list price',
    cls: 'sig-inflated',
    blurb: 'The discount is measured against a list price that was raised first.',
  },
};

export function signalMeta(signal) {
  return SIGNALS[signal] || SIGNALS.ROUTINE;
}

// Rank for sorting: true lows first, then strong, routine, inflated last.
export function signalRank(signal) {
  return { 'TRUE LOW': 0, STRONG: 1, ROUTINE: 2, INFLATED: 3 }[signal] ?? 2;
}
